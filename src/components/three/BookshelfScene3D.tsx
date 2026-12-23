"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { packBooksIntoShelves, type BookItem } from "@/data/books";

interface BookshelfScene3DProps {
  allBooks: BookItem[];
  filteredBooks: BookItem[];
  selectedBookId: string | null;
  onSelectBook: (bookId: string | null) => void;
  onHoverBook?: (bookId: string | null) => void;
}

interface BookRecord {
  item: BookItem;
  mesh: THREE.Mesh;
  frontMat: THREE.MeshStandardMaterial;
  targetPos: THREE.Vector3;
  targetRot: THREE.Euler;
  isVisible: boolean;
}

const SHELF_WIDTH = 7.8;
const USABLE_WIDTH = 7.25;
const BOOK_GAP = 0.024;
const SHELF_DEPTH = 1.5;
const TOP_SHELF_Y = 1.65;
const SHELF_STEP = 1.84;

function drawClothGrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  baseHex: string
) {
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(255, 255, 255, 0.024)";
  for (let x = 0; x < w; x += 4) {
    ctx.fillRect(x, 0, 1, h);
  }
  ctx.fillStyle = "rgba(0, 0, 0, 0.045)";
  for (let y = 0; y < h; y += 5) {
    ctx.fillRect(0, y, w, 1);
  }
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function createWalnutTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#332116";
    ctx.fillRect(0, 0, 512, 256);

    for (let y = 0; y < 256; y += 2) {
      const wave = Math.sin(y * 0.14) * 0.5 + 0.5;
      ctx.fillStyle =
        wave > 0.55
          ? "rgba(22, 12, 7, 0.24)"
          : "rgba(96, 62, 38, 0.16)";
      ctx.fillRect(0, y, 512, 2);
    }

    for (let i = 0; i < 42; i++) {
      const y = (i * 19) % 256;
      ctx.strokeStyle = "rgba(18, 10, 6, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + 4, 340, y - 4, 512, y + 2);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBackPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "#140d09");
    grad.addColorStop(0.5, "#1f140e");
    grad.addColorStop(1, "#120c08");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    for (let x = 0; x < 256; x += 32) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      ctx.fillRect(x, 0, 2, 512);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpineTexture(book: BookItem): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 104;
  canvas.height = 440;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    drawClothGrain(ctx, canvas.width, canvas.height, book.spineColor);

    const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    grad.addColorStop(0, "rgba(0,0,0,0.34)");
    grad.addColorStop(0.16, "rgba(255,255,255,0.08)");
    grad.addColorStop(0.84, "rgba(0,0,0,0.06)");
    grad.addColorStop(1, "rgba(0,0,0,0.38)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = book.accentColor;
    ctx.fillRect(14, 24, canvas.width - 28, 3);
    ctx.fillRect(14, canvas.height - 56, canvas.width - 28, 3);

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2 - 12);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = book.textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let fontSize = 18;
    ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
    while (ctx.measureText(book.title).width > 300 && fontSize > 11) {
      fontSize -= 1;
      ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
    }
    ctx.fillText(book.title, 0, 0);
    ctx.restore();

    const surname = book.author.split(" ").pop() ?? book.author;
    ctx.fillStyle = book.textColor;
    ctx.globalAlpha = 0.8;
    ctx.font = "500 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      surname.slice(0, 10).toUpperCase(),
      canvas.width / 2,
      canvas.height - 30
    );
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createFrontCoverTexture(book: BookItem): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    drawClothGrain(ctx, canvas.width, canvas.height, book.spineColor);

    const crease = ctx.createLinearGradient(0, 0, 28, 0);
    crease.addColorStop(0, "rgba(0,0,0,0.38)");
    crease.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = crease;
    ctx.fillRect(0, 0, 28, canvas.height);

    ctx.strokeStyle = book.accentColor;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.72;
    ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);
    ctx.globalAlpha = 1;

    ctx.fillStyle = book.accentColor;
    ctx.font = "500 15px monospace";
    ctx.textAlign = "left";
    ctx.fillText((book.yearRead ?? book.category).toUpperCase(), 58, 84);

    ctx.fillStyle = book.textColor;
    ctx.font = "700 32px system-ui, -apple-system, sans-serif";
    const titleLines = wrapLines(ctx, book.title, canvas.width - 116);
    let y = 160;
    for (const line of titleLines.slice(0, 6)) {
      ctx.fillText(line, 58, y);
      y += 42;
    }

    ctx.fillStyle = book.accentColor;
    ctx.fillRect(58, y + 14, 52, 3);

    ctx.fillStyle = book.textColor;
    ctx.globalAlpha = 0.88;
    ctx.font = "500 18px system-ui, -apple-system, sans-serif";
    const authorLines = wrapLines(ctx, book.author, canvas.width - 116);
    let ay = canvas.height - 76 - Math.max(authorLines.length - 1, 0) * 24;
    for (const line of authorLines.slice(0, 2)) {
      ctx.fillText(line, 58, ay);
      ay += 24;
    }
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createPageEdgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#ddd5c4";
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 3) {
      ctx.fillStyle =
        x % 6 === 0 ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.18)";
      ctx.fillRect(x, 0, 1, 256);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function BookshelfScene3D({
  allBooks,
  filteredBooks,
  selectedBookId,
  onSelectBook,
  onHoverBook,
}: BookshelfScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef<string | null>(selectedBookId);
  const onSelectRef = useRef(onSelectBook);
  const onHoverRef = useRef(onHoverBook);
  const shelfCountRef = useRef<number>(
    packBooksIntoShelves(filteredBooks, USABLE_WIDTH, BOOK_GAP).length
  );

  // Sync callbacks/selection refs
  useEffect(() => {
    selectedIdRef.current = selectedBookId;
  }, [selectedBookId]);

  useEffect(() => {
    onSelectRef.current = onSelectBook;
    onHoverRef.current = onHoverBook;
  }, [onSelectBook, onHoverBook]);

  // Reference to runtime scene updaters so filtering doesn't rebuild WebGL
  const applyLayoutRef = useRef<((books: BookItem[]) => void) | null>(null);
  const ensureFrontCoverRef = useRef<((bookId: string) => void) | null>(null);

  useEffect(() => {
    applyLayoutRef.current?.(filteredBooks);
  }, [filteredBooks]);

  useEffect(() => {
    if (selectedBookId) {
      ensureFrontCoverRef.current?.(selectedBookId);
    }
  }, [selectedBookId]);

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

    const initialWidth = Math.max(container.clientWidth, 1);
    const initialHeight = Math.max(container.clientHeight, 1);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x110b08, 0.032);

    const camera = new THREE.PerspectiveCamera(
      38,
      initialWidth / initialHeight,
      0.1,
      45
    );

    const updateCameraZ = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      const halfFovRad = THREE.MathUtils.degToRad(camera.fov / 2);
      const fitZ =
        (SHELF_WIDTH + 0.55) /
        (2 * Math.tan(halfFovRad) * Math.max(aspect, 0.32));
      camera.position.z = Math.max(8.5, Math.min(24, fitZ));
    };
    camera.position.set(0, 0.9, 8.5);
    updateCameraZ(initialWidth, initialHeight);

    // Warm library gallery lighting
    const ambient = new THREE.AmbientLight(0xf3e4d0, 0.68);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.8);
    keyLight.position.set(3.5, 6.5, 6.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const readingLamp = new THREE.PointLight(0xffdcb8, 12, 18);
    readingLamp.position.set(0, 1.8, 3.6);
    scene.add(readingLamp);

    const fillLight = new THREE.DirectionalLight(0xc9d2e3, 0.45);
    fillLight.position.set(-5.0, 0.5, 4.5);
    scene.add(fillLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const coverTextureCache = new Map<string, THREE.CanvasTexture>();

    // Walnut wood & recessed back panel textures
    const walnutTex = createWalnutTexture();
    const backTex = createBackPanelTexture();
    textures.push(walnutTex, backTex);

    const woodMat = new THREE.MeshStandardMaterial({
      map: walnutTex,
      roughness: 0.68,
      metalness: 0.06,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.92,
      metalness: 0.02,
    });
    materials.push(woodMat, backMat);

    const maxShelves = Math.max(
      packBooksIntoShelves(allBooks, USABLE_WIDTH, BOOK_GAP).length + 1,
      8
    );

    // Shelf structure container
    const bookcaseGroup = new THREE.Group();
    scene.add(bookcaseGroup);

    const plankGeo = new THREE.BoxGeometry(SHELF_WIDTH, 0.11, SHELF_DEPTH);
    geometries.push(plankGeo);

    const shelfPlanks: THREE.Mesh[] = [];
    // Top crown plank + shelf planks under each row
    const crownPlank = new THREE.Mesh(plankGeo, woodMat);
    crownPlank.position.set(0, TOP_SHELF_Y + 1.78, 0);
    crownPlank.receiveShadow = true;
    bookcaseGroup.add(crownPlank);

    for (let r = 0; r < maxShelves; r++) {
      const plank = new THREE.Mesh(plankGeo, woodMat);
      plank.position.set(0, TOP_SHELF_Y - r * SHELF_STEP - 0.055, 0);
      plank.receiveShadow = true;
      plank.castShadow = true;
      bookcaseGroup.add(plank);
      shelfPlanks.push(plank);
    }

    const tallHeight = maxShelves * SHELF_STEP + 2.2;
    const uprightGeo = new THREE.BoxGeometry(0.16, tallHeight, SHELF_DEPTH);
    const backGeo = new THREE.BoxGeometry(SHELF_WIDTH - 0.16, tallHeight, 0.08);
    geometries.push(uprightGeo, backGeo);

    const leftUpright = new THREE.Mesh(uprightGeo, woodMat);
    const rightUpright = new THREE.Mesh(uprightGeo, woodMat);
    const backPanel = new THREE.Mesh(backGeo, backMat);
    bookcaseGroup.add(leftUpright, rightUpright, backPanel);

    const updateBookcaseFrame = (activeShelfCount: number) => {
      shelfCountRef.current = activeShelfCount;
      for (let r = 0; r < shelfPlanks.length; r++) {
        shelfPlanks[r].visible = r < activeShelfCount;
      }
      const topEdge = TOP_SHELF_Y + 1.84;
      const bottomEdge =
        TOP_SHELF_Y - (activeShelfCount - 1) * SHELF_STEP - 0.12;
      const span = Math.max(topEdge - bottomEdge, 2.2);
      const centerY = (topEdge + bottomEdge) / 2;

      const scaleY = span / tallHeight;
      leftUpright.scale.set(1, scaleY, 1);
      rightUpright.scale.set(1, scaleY, 1);
      backPanel.scale.set(1, scaleY, 1);

      leftUpright.position.set(-SHELF_WIDTH / 2 + 0.08, centerY, 0);
      rightUpright.position.set(SHELF_WIDTH / 2 - 0.08, centerY, 0);
      backPanel.position.set(0, centerY, -SHELF_DEPTH / 2 + 0.04);
    };

    // Build all 148 book meshes once
    const pageTex = createPageEdgeTexture();
    textures.push(pageTex);

    const pageMat = new THREE.MeshStandardMaterial({
      map: pageTex,
      roughness: 0.86,
      metalness: 0,
    });
    materials.push(pageMat);

    const bookRecordMap = new Map<string, BookRecord>();
    const bookMeshes: THREE.Mesh[] = [];

    allBooks.forEach((book, idx) => {
      const bookHeight = 1.38 * book.heightScale;
      const bookDepth = 1.06;
      const geo = new THREE.BoxGeometry(book.thickness, bookHeight, bookDepth);
      geometries.push(geo);

      const spineTex = createSpineTexture(book);
      textures.push(spineTex);

      const frontMat = new THREE.MeshStandardMaterial({
        color: book.spineColor,
        roughness: 0.72,
        metalness: 0.04,
      });
      const backCoverMat = new THREE.MeshStandardMaterial({
        color: book.spineColor,
        roughness: 0.76,
        metalness: 0.04,
      });
      const spineMat = new THREE.MeshStandardMaterial({
        map: spineTex,
        roughness: 0.68,
        metalness: 0.05,
      });
      materials.push(frontMat, backCoverMat, spineMat);

      const faceMaterials = [
        frontMat,
        backCoverMat,
        pageMat,
        pageMat,
        spineMat,
        pageMat,
      ];

      const mesh = new THREE.Mesh(geo, faceMaterials);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.bookId = book.id;
      mesh.userData.jitterZ = ((idx % 5) - 2) * 0.014;

      scene.add(mesh);
      bookMeshes.push(mesh);
      bookRecordMap.set(book.id, {
        item: book,
        mesh,
        frontMat,
        targetPos: new THREE.Vector3(),
        targetRot: new THREE.Euler(0, 0, book.tilt ?? 0),
        isVisible: true,
      });
    });

    ensureFrontCoverRef.current = (bookId: string) => {
      const rec = bookRecordMap.get(bookId);
      if (!rec) return;
      if (!coverTextureCache.has(bookId)) {
        const coverTex = createFrontCoverTexture(rec.item);
        coverTextureCache.set(bookId, coverTex);
        textures.push(coverTex);
        rec.frontMat.color.setHex(0xffffff);
        rec.frontMat.map = coverTex;
        rec.frontMat.needsUpdate = true;
      }
    };

    applyLayoutRef.current = (visibleList: BookItem[]) => {
      const shelves = packBooksIntoShelves(visibleList, USABLE_WIDTH, BOOK_GAP);
      updateBookcaseFrame(shelves.length);

      const visibleIds = new Set(visibleList.map((b) => b.id));
      for (const [id, rec] of bookRecordMap) {
        const visible = visibleIds.has(id);
        rec.isVisible = visible;
        rec.mesh.visible = visible;
      }

      shelves.forEach((rowBooks, rowIdx) => {
        const rowWidth =
          rowBooks.reduce((acc, b) => acc + b.thickness, 0) +
          Math.max(rowBooks.length - 1, 0) * BOOK_GAP;
        // Left-aligned naturally from the inner wall of the left upright
        let cursorX = -USABLE_WIDTH / 2;
        if (rowBooks.length <= 6) {
          cursorX = -rowWidth / 2;
        }
        const shelfTopY = TOP_SHELF_Y - rowIdx * SHELF_STEP;

        for (const book of rowBooks) {
          const rec = bookRecordMap.get(book.id);
          if (!rec) continue;
          const bookHeight = 1.38 * book.heightScale;
          const x = cursorX + book.thickness / 2;
          const y = shelfTopY + bookHeight / 2;
          const z = 0.08 + (rec.mesh.userData.jitterZ as number);
          const tilt = book.tilt ?? 0;

          rec.targetPos.set(x, y, z);
          rec.targetRot.set(0, 0, tilt);

          if (rec.mesh.position.lengthSq() === 0) {
            rec.mesh.position.copy(rec.targetPos);
            rec.mesh.rotation.copy(rec.targetRot);
          }

          cursorX += book.thickness + BOOK_GAP;
        }
      });
    };

    // Initial layout
    applyLayoutRef.current(filteredBooks);
    if (selectedBookId) {
      ensureFrontCoverRef.current(selectedBookId);
    }

    // Pointer & raycasting over window so scrolling works seamlessly everywhere
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(99, 99);
    const pointerParallax = { x: 0, y: 0 };
    let hoveredBookId: string | null = null;
    let pointerDownPos = { x: 0, y: 0 };
    let pointerDownOnUI = false;

    const isInsideUI = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('[data-ui-overlay="true"]'));
    };

    const updateNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -((clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      pointerNDC.set(nx, ny);
      pointerParallax.x = nx;
      pointerParallax.y = ny;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (isInsideUI(event.target)) {
        if (hoveredBookId !== null) {
          hoveredBookId = null;
          document.body.style.cursor = "";
          onHoverRef.current?.(null);
        }
        return;
      }

      updateNDC(event.clientX, event.clientY);
      raycaster.setFromCamera(pointerNDC, camera);
      const visibleMeshes = bookMeshes.filter((m) => m.visible);
      const hits = raycaster.intersectObjects(visibleMeshes, false);
      const nextHover =
        hits.length > 0 ? (hits[0].object.userData.bookId as string) : null;

      if (nextHover !== hoveredBookId) {
        hoveredBookId = nextHover;
        document.body.style.cursor = nextHover ? "pointer" : "";
        onHoverRef.current?.(nextHover);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      pointerDownOnUI = isInsideUI(event.target);
      pointerDownPos = { x: event.clientX, y: event.clientY };
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pointerDownOnUI || isInsideUI(event.target)) return;
      const dist = Math.hypot(
        event.clientX - pointerDownPos.x,
        event.clientY - pointerDownPos.y
      );
      if (dist > 8) return;

      updateNDC(event.clientX, event.clientY);
      raycaster.setFromCamera(pointerNDC, camera);
      const visibleMeshes = bookMeshes.filter((m) => m.visible);
      const hits = raycaster.intersectObjects(visibleMeshes, false);

      if (hits.length > 0) {
        const clickedId = hits[0].object.userData.bookId as string;
        onSelectRef.current(
          selectedIdRef.current === clickedId ? null : clickedId
        );
      } else if (selectedIdRef.current !== null) {
        onSelectRef.current(null);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      updateCameraZ(w, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    const animPos = new THREE.Vector3();
    const animScale = new THREE.Vector3();
    let dampedCamY = 0.9;

    if (reducedMotion) {
      renderer.render(scene, camera);
    }

    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const scrollRatio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

      const count = Math.max(shelfCountRef.current, 1);
      const topCamY = 1.05;
      const bottomCamY = Math.min(
        topCamY,
        TOP_SHELF_Y - (count - 1) * SHELF_STEP + 0.72
      );
      const targetCamY = THREE.MathUtils.lerp(
        topCamY,
        bottomCamY,
        scrollRatio
      );
      dampedCamY += (targetCamY - dampedCamY) * 0.1;

      const selectedId = selectedIdRef.current;
      const isDesktop = container.clientWidth >= 768;

      const camTargetX = selectedId ? 0 : pointerParallax.x * 0.22;
      const camTargetY = selectedId
        ? dampedCamY
        : dampedCamY + pointerParallax.y * 0.14;
      camera.position.x += (camTargetX - camera.position.x) * 0.08;
      camera.position.y += (camTargetY - camera.position.y) * 0.12;
      camera.lookAt(0, dampedCamY - 0.04, 0);

      readingLamp.position.set(
        pointerParallax.x * 0.9,
        dampedCamY + 1.15,
        3.6
      );

      for (const rec of bookRecordMap.values()) {
        if (!rec.isVisible) continue;
        const isSelected = rec.item.id === selectedId;
        const isHovered = rec.item.id === hoveredBookId;

        let rx = rec.targetRot.x;
        let ry = rec.targetRot.y;
        let rz = rec.targetRot.z;
        let s = 1;

        if (isSelected) {
          animPos.set(
            isDesktop ? -1.25 : 0,
            isDesktop ? dampedCamY - 0.06 : dampedCamY + 0.35,
            isDesktop ? camera.position.z - 3.65 : camera.position.z - 4.1
          );
          rx = pointerParallax.y * 0.1;
          ry = -Math.PI / 2 + pointerParallax.x * 0.18;
          rz = 0;
          s = isDesktop ? 1.24 : 0.95;
        } else if (isHovered) {
          animPos.set(
            rec.targetPos.x,
            rec.targetPos.y + 0.04,
            rec.targetPos.z + 0.36
          );
          rx = -0.05;
        } else {
          animPos.copy(rec.targetPos);
        }

        rec.mesh.position.lerp(animPos, 0.13);
        rec.mesh.rotation.x += (rx - rec.mesh.rotation.x) * 0.13;
        rec.mesh.rotation.y += (ry - rec.mesh.rotation.y) * 0.13;
        rec.mesh.rotation.z += (rz - rec.mesh.rotation.z) * 0.13;
        animScale.setScalar(s);
        rec.mesh.scale.lerp(animScale, 0.13);
      }

      renderer.render(scene, camera);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.body.style.cursor = "";
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      resizeObserver.disconnect();

      for (const geo of geometries) geo.dispose();
      for (const mat of materials) mat.dispose();
      for (const tex of textures) tex.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // Only build WebGL scene once on mount for allBooks
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allBooks]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Bookshelf"
      className="fixed inset-0 z-0 h-[100dvh] w-full bg-[radial-gradient(circle_at_50%_35%,#22150d_0%,#110b08_55%,#090605_100%)] select-none"
    />
  );
}
