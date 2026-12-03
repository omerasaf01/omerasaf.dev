"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollStore";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uScroll;
  uniform float uVelocity;
  uniform vec2 uMouse;

  varying vec3 vNormalDir;
  varying vec3 vViewPos;
  varying float vElevation;
  varying vec2 vUv;

  float surfaceHeight(vec2 p, float t, float scrollVal, float vel, vec2 mousePos) {
    float freq = 0.55 + scrollVal * 0.45;
    float wave1 = sin(p.x * freq + t * 0.42 + scrollVal * 3.14) * cos(p.y * (freq * 1.15) - t * 0.31);
    float wave2 = sin((p.x * 0.72 - p.y * 0.58) * 1.15 - t * 0.24 + scrollVal * 2.1) * 0.48;
    float wave3 = cos((p.x + p.y) * 1.65 + t * 0.18) * 0.22;

    float distToMouse = length(p.xy - mousePos * vec2(7.5, 4.5));
    float ripple = exp(-distToMouse * 0.36) * sin(distToMouse * 2.4 - t * 2.4) * 0.42;

    float energy = 1.0 + clamp(abs(vel) * 0.035, 0.0, 0.55);
    return (wave1 + wave2 + wave3) * 0.62 * energy + ripple;
  }

  void main() {
    vUv = uv;
    float eps = 0.08;

    float h0 = surfaceHeight(position.xy, uTime, uScroll, uVelocity, uMouse);
    float hx = surfaceHeight(position.xy + vec2(eps, 0.0), uTime, uScroll, uVelocity, uMouse);
    float hy = surfaceHeight(position.xy + vec2(0.0, eps), uTime, uScroll, uVelocity, uMouse);

    vec3 displaced = vec3(position.x, position.y, position.z + h0);
    vec3 tangentX = vec3(eps, 0.0, hx - h0);
    vec3 tangentY = vec3(0.0, eps, hy - h0);
    vec3 objNormal = normalize(cross(tangentX, tangentY));

    vNormalDir = normalize(normalMatrix * objNormal);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPosition.xyz;
    vElevation = h0;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uScroll;

  varying vec3 vNormalDir;
  varying vec3 vViewPos;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec3 normal = normalize(vNormalDir);
    vec3 viewDir = normalize(vViewPos);

    // Studio key and rim lighting
    vec3 keyDir = normalize(vec3(0.55, 0.72, 0.65));
    vec3 rimDir = normalize(vec3(-0.65, -0.35, 0.55));

    float keyDiff = max(dot(normal, keyDir), 0.0);
    float rimDiff = max(dot(normal, rimDir), 0.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);

    vec3 baseTone = vec3(0.032, 0.032, 0.039);
    vec3 silverHighlight = vec3(0.24, 0.245, 0.275);
    vec3 rimTone = vec3(0.14, 0.145, 0.17);

    vec3 color = baseTone;
    color += silverHighlight * pow(keyDiff, 1.8) * 0.65;
    color += rimTone * rimDiff * 0.55;
    color += vec3(0.45, 0.46, 0.52) * fresnel * 0.42;

    // Subtle topographic contour hairlines shifting calmly with scroll
    float contourPhase = vElevation * 6.5 + uScroll * 2.5;
    float contourDist = abs(fract(contourPhase) - 0.5);
    float contourLine = 1.0 - smoothstep(0.0, 0.045, contourDist);
    color += vec3(0.32, 0.33, 0.37) * contourLine * 0.34;

    // Soft edge vignette so the sculpture melts cleanly into #08080a
    vec2 centered = vUv - 0.5;
    float radialFade = 1.0 - smoothstep(0.26, 0.52, length(centered));

    gl_FragColor = vec4(color, radialFade * 0.92);
  }
`;

export default function ShaderSurface3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, -1.35, 6.4);
    camera.lookAt(0, 0.2, 0);

    const geometry = new THREE.PlaneGeometry(20, 14, 150, 105);
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uVelocity: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    const surface = new THREE.Mesh(geometry, material);
    surface.rotation.x = -0.82;
    surface.position.set(0, -0.35, -1.2);
    scene.add(surface);

    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    const handlePointerMove = (event: PointerEvent) => {
      pointer.targetX = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.targetY = -((event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    if (reducedMotion) {
      renderer.render(scene, camera);
    }

    let rafId = 0;
    let dampedScroll = 0;
    let dampedVelocity = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      dampedScroll += (scrollState.progress - dampedScroll) * 0.06;
      dampedVelocity += (scrollState.velocity - dampedVelocity) * 0.07;
      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.05;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.05;

      uniforms.uTime.value = elapsed;
      uniforms.uScroll.value = dampedScroll;
      uniforms.uVelocity.value = dampedVelocity;
      uniforms.uMouse.value.set(pointer.currentX, pointer.currentY);

      // Calm cinematic camera arc across scroll
      surface.rotation.x = -0.82 + dampedScroll * 0.24;
      surface.rotation.z = Math.sin(dampedScroll * Math.PI) * 0.14;
      camera.position.x = pointer.currentX * 0.35;
      camera.position.y = -1.35 + dampedScroll * 1.45 + pointer.currentY * 0.22;
      camera.position.z = 6.4 - Math.sin(dampedScroll * Math.PI) * 0.85;
      camera.lookAt(0, 0.15 - dampedScroll * 0.25, -0.6);

      renderer.render(scene, camera);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
