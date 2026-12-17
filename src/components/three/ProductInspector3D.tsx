"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCcw, Sparkles, Sun, Moon, ZoomIn, ZoomOut } from "lucide-react";
import type { Perfume } from "@/data/perfumes";
import { createStudioEnvironment } from "@/lib/three/flaconFactory";
import { buildAtmosphericWorld } from "@/lib/three/worldBuilders";

type StudioMood = "crimson" | "noir" | "white";

export default function ProductInspector3D({ perfume }: { perfume: Perfume }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [mood, setMood] = useState<StudioMood>("crimson");
  const [zoomed, setZoomed] = useState(false);
  const [tilt, setTilt] = useState({ yaw: 0, pitch: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, yaw: 0, pitch: 0 });

  // WebGL ambient 3D world behind the real isolated transparent bottle
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const envTex = createStudioEnvironment(renderer);
    const scene = new THREE.Scene();
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.z = 9.8;

    const key = new THREE.DirectionalLight(0xffffff, 1.3);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.PointLight(perfume.visual.lightHex, 4.2, 22);
    rim.position.set(-4, 1.2, -1.5);
    scene.add(rim);

    const backdrop = new THREE.Group();
    scene.add(backdrop);

    const animate = buildAtmosphericWorld(perfume.id, backdrop);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    const loop = (ms: number) => {
      rafId = requestAnimationFrame(loop);
      const t = ms * 0.001;
      animate(0.35 + Math.sin(t * 0.25) * 0.15, t);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      envTex.dispose();
      renderer.dispose();
    };
  }, [perfume]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) {
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ yaw: nx * 24, pitch: -ny * 16 });
      return;
    }
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.yaw = Math.max(-36, Math.min(36, dragRef.current.yaw + dx * 0.25));
    dragRef.current.pitch = Math.max(-22, Math.min(22, dragRef.current.pitch - dy * 0.2));
    setTilt({ yaw: dragRef.current.yaw, pitch: dragRef.current.pitch });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const resetPose = () => {
    dragRef.current.yaw = 0;
    dragRef.current.pitch = 0;
    setTilt({ yaw: 0, pitch: 0 });
    setZoomed(false);
  };

  const bgGradient =
    mood === "white"
      ? "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.22), rgba(15,15,16,0.96) 65%)"
      : mood === "noir"
      ? "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06), #030303 68%)"
      : "radial-gradient(circle at 50% 45%, rgba(217,30,54,0.28), #050505 70%)";

  const bottleGlow =
    mood === "white"
      ? "drop-shadow(0 30px 55px rgba(255,255,255,0.24)) drop-shadow(0 18px 36px rgba(0,0,0,0.95))"
      : mood === "noir"
      ? "drop-shadow(0 30px 55px rgba(0,0,0,0.98))"
      : "drop-shadow(0 28px 60px rgba(217,30,54,0.42)) drop-shadow(0 18px 38px rgba(0,0,0,0.95))";

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={() => {
        if (!dragRef.current.active) setTilt({ yaw: 0, pitch: 0 });
      }}
      className="relative flex h-[400px] w-full touch-pan-y cursor-grab items-center justify-center overflow-hidden border border-white/15 bg-[#050505] active:cursor-grabbing sm:h-[540px] lg:h-[640px]"
      style={{ background: bgGradient }}
    >
      {/* Ambient 3D WebGL Particles & Geometry */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Real Isolated 3D-Perspective Bottle Cutout (No Background) */}
      <div
        className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center p-10 transition-transform duration-300 ease-out"
        style={{
          perspective: "1200px",
        }}
      >
        <div
          className="animate-slow-float relative flex h-[76%] w-full max-w-[380px] items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.pitch}deg) rotateY(${tilt.yaw}deg) scale(${zoomed ? 1.18 : 1})`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={perfume.cutoutImage}
            alt={`${perfume.name} isolated bottle`}
            className="max-h-full max-w-full select-none object-contain"
            style={{ filter: bottleGlow }}
          />
        </div>
      </div>

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-5 z-20 flex items-center justify-between px-6 text-[10px] uppercase tracking-[0.28em] text-white/70">
        <span>3D Perspective Studio · Drag To Tilt</span>
        <span>{perfume.volume} · Extrait de Parfum</span>
      </div>

      {/* Studio Control Bar */}
      <div className="glass-panel absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 px-3 py-2 sm:inset-x-4 sm:bottom-4 sm:px-4 sm:py-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMood("crimson")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition ${
              mood === "crimson"
                ? "bg-[#d91e36] text-white font-medium"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Sparkles className="h-3 w-3" /> Crimson
          </button>
          <button
            type="button"
            onClick={() => setMood("noir")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition ${
              mood === "noir"
                ? "bg-white text-[#050505] font-medium"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Moon className="h-3 w-3" /> Noir
          </button>
          <button
            type="button"
            onClick={() => setMood("white")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition ${
              mood === "white"
                ? "bg-white text-[#050505] font-medium"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Sun className="h-3 w-3" /> Spotlight
          </button>
        </div>

        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="flex items-center gap-1 text-white/75 transition hover:text-[#d91e36]"
          >
            {zoomed ? <ZoomOut className="h-3 w-3" /> : <ZoomIn className="h-3 w-3" />}
            {zoomed ? "1.0x" : "Zoom"}
          </button>
          <button
            type="button"
            onClick={resetPose}
            aria-label="Reset 3D view"
            className="flex items-center gap-1 text-white/75 transition hover:text-[#d91e36]"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
