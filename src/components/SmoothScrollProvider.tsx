"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { setScrollMetrics } from "@/lib/scrollStore";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { locale } = useLanguage();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      const handleNativeScroll = () => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const p =
          docHeight > 0
            ? Math.min(Math.max(window.scrollY / docHeight, 0), 1)
            : 0;
        setScrollMetrics(p, 0);
        ScrollTrigger.update();
      };
      window.addEventListener("scroll", handleNativeScroll, { passive: true });
      handleNativeScroll();
      return () => {
        window.removeEventListener("scroll", handleNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const onLenisScroll = ({
      progress,
      velocity,
    }: {
      progress: number;
      velocity: number;
    }) => {
      setScrollMetrics(progress, velocity);
      ScrollTrigger.update();
    };

    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      const pathPart = href.slice(0, hashIndex);
      if (pathPart && pathPart !== "/" && pathPart !== window.location.pathname) {
        return;
      }
      if (pathPart === "/" && window.location.pathname !== "/") {
        return;
      }
      const hash = href.slice(hashIndex);
      if (!hash || hash === "#") return;
      const destination = document.querySelector(hash);
      if (destination) {
        event.preventDefault();
        lenis.scrollTo(destination as HTMLElement, { offset: 0 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [locale]);

  return <>{children}</>;
}
