"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCcw, Sparkles, Sun, Moon } from "lucide-react";
import type { Perfume } from "@/data/perfumes";
import { createStudioEnvironment } from "@/lib/three/flaconFactory";
import { buildPerfumeWorld } from "@/lib/three/worldBuilders";

type StudioMood = "aura" | "noir" | "golden";

export default function ProductInspector3D({ perfume }: { perfume: Perfume }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mood, setMood] = useState<StudioMood>("aura");
  const [autoSpin, setAutoSpin] = useState(true);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, yaw: 0.25, pitch: -0.05 });
  const moodRef = useRef<StudioMood>(mood);
  const autoSpinRef = useRef<boolean>(autoSpin);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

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
    renderer.toneMappingExposure = 1.18;

    const envTex = createStudioEnvironment(renderer);
    const scene = new THREE.Scene();
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.z = 9.8;

    const key = new THREE.DirectionalLight(0xfff8ee, 1.4);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.PointLight(perfume.visual.lightHex, 4.5, 22);
    rim.position.set(-4, 1.2, -1.5);
    scene.add(rim);

    const accentFill = new THREE.PointLight(0xc9a45c, 2.2, 18);
    accentFill.position.set(4, -2, 2);
    scene.add(accentFill);

    const holder = new THREE.Group();
    const bottle = new THREE.Group();
    const backdrop = new THREE.Group();
    holder.add(bottle);
    scene.add(holder, backdrop);

    const animate = buildPerfumeWorld(perfume.id, bottle, backdrop);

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
    let smoothYaw = dragRef.current.yaw;
    let smoothPitch = dragRef.current.pitch;

    const loop = (ms: number) => {
      rafId = requestAnimationFrame(loop);
      const t = ms * 0.001;

      if (autoSpinRef.current && !dragRef.current.active) {
        dragRef.current.yaw += 0.004;
      }

      smoothYaw += (dragRef.current.yaw - smoothYaw) * 0.12;
      smoothPitch += (dragRef.current.pitch - smoothPitch) * 0.12;

      holder.rotation.set(smoothPitch, smoothYaw, 0);

      // Update studio lighting mood dynamically
      if (moodRef.current === "noir") {
        key.intensity = 0.7;
        rim.intensity = 5.5;
        rim.color.setHex(perfume.visual.lightHex);
        accentFill.intensity = 0.6;
      } else if (moodRef.current === "golden") {
        key.intensity = 1.65;
        rim.intensity = 4.2;
        rim.color.setHex(0xdcb464);
        accentFill.intensity = 3.2;
      } else {
        key.intensity = 1.35;
        rim.intensity = 4.5;
        rim.color.setHex(perfume.visual.lightHex);
        accentFill.intensity = 2.0;
      }

      animate(0.35 + Math.sin(t * 0.2) * 0.15, t);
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
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.yaw += dx * 0.01;
    dragRef.current.pitch = Math.max(-0.55, Math.min(0.55, dragRef.current.pitch + dy * 0.008));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const resetPose = () => {
    dragRef.current.yaw = 0.2;
    dragRef.current.pitch = -0.05;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative h-[480px] w-full cursor-grab overflow-hidden border border-[#f1ece2]/10 bg-[#070605] active:cursor-grabbing sm:h-[580px] lg:h-[650px]"
      style={{ background: perfume.visual.ambientBg }}
    >
      <canvas ref={canvasRef} className="h-full w-full touch-none" />

      {/* Subtle studio reticle */}
      <div className="pointer-events-none absolute inset-x-0 top-5 flex items-center justify-between px-6 text-[10px] uppercase tracking-[0.28em] text-[#f1ece2]/60">
        <span>3D Atelier · Drag To Orbit</span>
        <span>{perfume.volume} · Extrait de Parfum</span>
      </div>

      {/* Studio Control Bar */}
      <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 border border-[#f1ece2]/12 bg-[#050505]/75 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMood("aura")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition ${
              mood === "aura"
                ? "bg-[#c9a45c] text-[#050505]"
                : "text-[#f1ece2]/70 hover:text-[#f1ece2]"
            }`}
          >
            <Sparkles className="h-3 w-3" /> Aura
          </button>
          <button
            type="button"
            onClick={() => setMood("noir")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition ${
              mood === "noir"
                ? "bg-[#c9a45c] text-[#050505]"
                : "text-[#f1ece2]/70 hover:text-[#f1ece2]"
            }`}
          >
            <Moon className="h-3 w-3" /> Noir
          </button>
          <button
            type="button"
            onClick={() => setMood("golden")}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] transition ${
              mood === "golden"
                ? "bg-[#c9a45c] text-[#050505]"
                : "text-[#f1ece2]/70 hover:text-[#f1ece2]"
            }`}
          >
            <Sun className="h-3 w-3" /> 24K Gold
          </button>
        </div>

        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className="text-[#f1ece2]/75 transition hover:text-[#c9a45c]"
          >
            {autoSpin ? "Pause Spin" : "Auto Spin"}
          </button>
          <button
            type="button"
            onClick={resetPose}
            aria-label="Reset 3D view"
            className="flex items-center gap-1 text-[#f1ece2]/75 transition hover:text-[#c9a45c]"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
