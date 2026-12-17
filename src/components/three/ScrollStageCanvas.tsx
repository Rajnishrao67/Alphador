"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { FEATURED_CHAPTER_PERFUMES, type WorldId } from "@/data/perfumes";
import { createStudioEnvironment } from "@/lib/three/flaconFactory";
import { buildPerfumeWorld, type WorldAnimator } from "@/lib/three/worldBuilders";

export interface SceneAnchor {
  id: WorldId | "intro";
  sectionEl: HTMLElement | null;
  pinEl: HTMLElement | null;
  dragYaw: number;
  dragPitch: number;
  isDragging: boolean;
}

interface ScrollStageCanvasProps {
  anchorsRef: React.MutableRefObject<Map<string, SceneAnchor>>;
  onScrollProgress?: (activeId: string, progressMap: Record<string, number>) => void;
}

export default function ScrollStageCanvas({
  anchorsRef,
  onScrollProgress,
}: ScrollStageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressCbRef = useRef(onScrollProgress);

  useEffect(() => {
    progressCbRef.current = onScrollProgress;
  }, [onScrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setScissorTest(true);

    const envTex = createStudioEnvironment(renderer);

    interface BuiltScene {
      id: WorldId | "intro";
      scene: THREE.Scene;
      camera: THREE.PerspectiveCamera;
      holder: THREE.Group;
      bottle: THREE.Group;
      backdrop: THREE.Group;
      animate: WorldAnimator;
      deskOffset: [number, number];
      q: number;
      smoothDragYaw: number;
      smoothDragPitch: number;
    }

    const specs: Array<{
      id: WorldId | "intro";
      lightHex: number;
      deskOffset: [number, number];
    }> = [
      { id: "intro", lightHex: 0xc9a45c, deskOffset: [0.22, -0.18] },
      ...FEATURED_CHAPTER_PERFUMES.map((p) => ({
        id: p.id,
        lightHex: p.visual.lightHex,
        deskOffset: p.visual.deskOffset,
      })),
    ];

    const builtScenes: BuiltScene[] = specs.map((spec) => {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.z = 11;
      scene.environment = envTex;

      const key = new THREE.DirectionalLight(0xfff8ee, 1.3);
      key.position.set(4, 5, 6);
      scene.add(key);

      const fill = new THREE.DirectionalLight(0xd9e6ff, 0.45);
      fill.position.set(-5, -2, 4);
      scene.add(fill);

      const rim = new THREE.PointLight(spec.lightHex, 4.2, 22);
      rim.position.set(-4, 1.2, -1.2);
      scene.add(rim);

      const holder = new THREE.Group();
      const bottle = new THREE.Group();
      const backdrop = new THREE.Group();
      holder.add(bottle);
      scene.add(holder, backdrop);

      const animate = buildPerfumeWorld(spec.id, bottle, backdrop);

      return {
        id: spec.id,
        scene,
        camera,
        holder,
        bottle,
        backdrop,
        animate,
        deskOffset: spec.deskOffset,
        q: 0,
        smoothDragYaw: 0,
        smoothDragPitch: 0,
      };
    });

    let mx = 0;
    let my = 0;
    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let width = 0;
    let height = 0;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      renderer.setSize(width, height, false);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let frameCounter = 0;

    const renderFrame = (timeMs: number) => {
      rafId = requestAnimationFrame(renderFrame);
      const t = still ? 0 : timeMs * 0.001;
      const vhPx = window.innerHeight;
      const vwPx = window.innerWidth;
      const mobile = vwPx <= 860;

      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, vwPx, vhPx);
      renderer.clear();
      renderer.setScissorTest(true);

      let activeId = "intro";
      let bestVisible = 0;
      const progressSnapshot: Record<string, number> = {};

      for (const s of builtScenes) {
        const anchor = anchorsRef.current.get(s.id);
        if (!anchor?.sectionEl || !anchor?.pinEl) continue;

        const secRect = anchor.sectionEl.getBoundingClientRect();
        const pinRect = anchor.pinEl.getBoundingClientRect();

        if (pinRect.bottom <= 0 || pinRect.top >= vhPx || pinRect.width <= 0 || pinRect.height <= 0) {
          continue;
        }

        // Compute visibility score for active chapter indicator
        const visibleHeight = Math.min(pinRect.bottom, vhPx) - Math.max(pinRect.top, 0);
        if (visibleHeight > bestVisible) {
          bestVisible = visibleHeight;
          activeId = s.id;
        }

        const totalScrollable = Math.max(1, secRect.height - pinRect.height);
        const goal = Math.min(1, Math.max(0, -secRect.top / totalScrollable));
        s.q += (goal - s.q) * (still ? 1 : 0.095);
        progressSnapshot[s.id] = s.q;

        // Clamp scissor rect to viewport
        const left = Math.max(0, Math.floor(pinRect.left));
        const right = Math.min(vwPx, Math.ceil(pinRect.right));
        const top = Math.max(0, Math.floor(pinRect.top));
        const bottom = Math.min(vhPx, Math.ceil(pinRect.bottom));
        const scW = right - left;
        const scH = bottom - top;
        if (scW <= 0 || scH <= 0) continue;

        const glBottom = vhPx - Math.ceil(pinRect.bottom);
        renderer.setViewport(pinRect.left, glBottom, pinRect.width, pinRect.height);
        renderer.setScissor(left, vhPx - bottom, scW, scH);

        s.camera.aspect = pinRect.width / pinRect.height;
        s.camera.updateProjectionMatrix();

        const viewH = 2 * Math.tan(THREE.MathUtils.degToRad(15)) * 11;
        const viewW = viewH * s.camera.aspect;
        const scale = mobile ? Math.min(0.56, viewW / 4.4) : Math.min(0.84, viewW / 8.8);

        if (!anchor.isDragging) {
          anchor.dragYaw *= 0.94;
          anchor.dragPitch *= 0.94;
        }
        s.smoothDragYaw += (anchor.dragYaw - s.smoothDragYaw) * 0.14;
        s.smoothDragPitch += (anchor.dragPitch - s.smoothDragPitch) * 0.14;

        s.holder.scale.setScalar(scale);
        s.holder.position.set(
          mobile ? 0 : s.deskOffset[0] * viewW,
          mobile ? (s.id === "addyction" ? 0.38 : 0.72) : s.deskOffset[1],
          0
        );
        s.holder.rotation.set(my * 0.16 + s.smoothDragPitch, mx * 0.34 + s.smoothDragYaw, 0);

        s.backdrop.scale.setScalar(mobile ? 0.62 : 1);
        s.backdrop.position.x = mobile ? 0 : s.id === "scarface" ? 0 : s.deskOffset[0] * viewW;

        s.animate(s.q, t);
        renderer.render(s.scene, s.camera);
      }

      frameCounter++;
      if (frameCounter % 6 === 0 && progressCbRef.current) {
        progressCbRef.current(activeId, progressSnapshot);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      envTex.dispose();
      renderer.dispose();
    };
  }, [anchorsRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-screen w-screen"
    />
  );
}
