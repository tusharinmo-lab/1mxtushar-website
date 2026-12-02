"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";

declare global {
  interface Window {
    __observeReveals?: (scope?: ParentNode) => void;
    __bindTilt?: (scope?: ParentNode) => void;
  }
}

export function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    const cleanups: Array<() => void> = [];
    const disposables: Array<{ dispose: () => void }> = [];
    let mouseX = 0;
    let mouseY = 0;
    let raf = 0;

    const onMouse = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    if (finePointer) window.addEventListener("mousemove", onMouse);
    cleanups.push(() => window.removeEventListener("mousemove", onMouse));

    function makeRenderer(canvas: HTMLCanvasElement) {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      disposables.push(renderer);
      return renderer;
    }

    function sizeRenderer(renderer: THREE.WebGLRenderer, canvas: HTMLCanvasElement) {
      const w = canvas.clientWidth || canvas.parentElement?.clientWidth || 300;
      const h = canvas.clientHeight || canvas.parentElement?.clientHeight || 300;
      const ratio = window.devicePixelRatio || 1;
      const cw = canvas.width / ratio;
      const ch = canvas.height / ratio;
      if (Math.abs(cw - w) > 2 || Math.abs(ch - h) > 2) renderer.setSize(w, h, false);
      return { w, h };
    }

    const starCanvas = document.getElementById("starfield") as HTMLCanvasElement | null;
    if (starCanvas) {
      const renderer = makeRenderer(starCanvas);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
      camera.position.z = 8;
      const count = isMobile ? 350 : 900;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = [
        [1, 1, 1],
        [1, 0.84, 0.04],
        [0.57, 0.37, 1],
        [0.13, 0.83, 0.93],
      ];
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 30;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
        const c = palette[(Math.random() * palette.length) | 0];
        col[i * 3] = c[0];
        col[i * 3 + 1] = c[1];
        col[i * 3 + 2] = c[2];
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      disposables.push(geo);
      const mat = new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
      });
      disposables.push(mat);
      const stars = new THREE.Points(geo, mat);
      scene.add(stars);
      const resize = () => {
        const s = sizeRenderer(renderer, starCanvas);
        camera.aspect = s.w / Math.max(s.h, 1);
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);
      cleanups.push(() => window.removeEventListener("resize", resize));
      let t = 0;
      const frame = () => {
        t += 0.0016;
        stars.rotation.y = t * 2 + mouseX * 0.06;
        stars.rotation.x = mouseY * 0.04;
        renderer.render(scene, camera);
        if (!prefersReduced) raf = requestAnimationFrame(frame);
      };
      frame();
    }

    return () => {
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
      disposables.forEach((item) => item.dispose());
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    const cleanups: Array<() => void> = [];
    const disposables: Array<{ dispose: () => void }> = [];
    let mouseX = 0;
    let mouseY = 0;

    const onMouse = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    if (finePointer) window.addEventListener("mousemove", onMouse);
    cleanups.push(() => window.removeEventListener("mousemove", onMouse));

    let revealIO: IntersectionObserver | null = null;
    const observeReveals = (scope?: ParentNode) => {
      const root = scope || document;
      const els = root.querySelectorAll(".reveal:not(.visible)");
      if (!revealIO && "IntersectionObserver" in window && !prefersReduced) {
        revealIO = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealIO?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
      }
      els.forEach((el) => {
        if (revealIO) revealIO.observe(el);
        else el.classList.add("visible");
      });
    };
    const tiltAbort = new AbortController();
    const bindTilt = (scope?: ParentNode) => {
      if (!finePointer || prefersReduced) return;
      (scope || document).querySelectorAll(".tilt:not([data-tilt-bound])").forEach((node) => {
        const card = node as HTMLElement;
        card.setAttribute("data-tilt-bound", "1");
        let frame = 0;
        card.addEventListener(
          "mousemove",
          (event) => {
            const r = card.getBoundingClientRect();
            const px = (event.clientX - r.left) / r.width - 0.5;
            const py = (event.clientY - r.top) / r.height - 0.5;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
              card.style.transform = `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) translateY(-4px)`;
            });
          },
          { signal: tiltAbort.signal }
        );
        card.addEventListener(
          "mouseleave",
          () => {
            cancelAnimationFrame(frame);
            card.style.transform = "";
          },
          { signal: tiltAbort.signal }
        );
      });
    };
    window.__observeReveals = observeReveals;
    window.__bindTilt = bindTilt;
    observeReveals();
    bindTilt();

    if (finePointer) {
      const dot = document.getElementById("cursorDot");
      const ring = document.getElementById("cursorRing");
      if (dot && ring) {
        let mx = -100;
        let my = -100;
        let rx = -100;
        let ry = -100;
        let cursorFrame = 0;
        const move = (event: MouseEvent) => {
          mx = event.clientX;
          my = event.clientY;
          dot.style.left = `${mx}px`;
          dot.style.top = `${my}px`;
        };
        const follow = () => {
          rx += (mx - rx) * 0.16;
          ry += (my - ry) * 0.16;
          ring.style.left = `${rx}px`;
          ring.style.top = `${ry}px`;
          cursorFrame = requestAnimationFrame(follow);
        };
        const over = (event: MouseEvent) => {
          const target = event.target instanceof Element ? event.target.closest("a, button, .tilt") : null;
          ring.style.width = target ? "56px" : "34px";
          ring.style.height = target ? "56px" : "34px";
          ring.style.borderColor = target ? "rgba(255,214,10,0.9)" : "rgba(255,214,10,0.45)";
        };
        window.addEventListener("mousemove", move);
        document.addEventListener("mouseover", over);
        follow();
        cleanups.push(() => {
          cancelAnimationFrame(cursorFrame);
          window.removeEventListener("mousemove", move);
          document.removeEventListener("mouseover", over);
        });
      }
    }

    return () => {
      tiltAbort.abort();
      revealIO?.disconnect();
      delete window.__observeReveals;
      delete window.__bindTilt;
      cleanups.forEach((fn) => fn());
      disposables.forEach((item) => item.dispose());
    };
  }, [pathname]);

  return (
    <>
      <canvas id="starfield" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div className="cursor-dot" id="cursorDot" aria-hidden="true" />
      <div className="cursor-ring" id="cursorRing" aria-hidden="true" />
    </>
  );
}
