"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  MoveHorizontal,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from "lucide-react";
import { FEATURED_CHAPTER_PERFUMES, type Perfume } from "@/data/perfumes";
import { useStore } from "@/context/StoreContext";
import ScrollStageCanvas, { type SceneAnchor } from "./three/ScrollStageCanvas";
import VideoShowcase from "./VideoShowcase";
import CollectionVault from "./CollectionVault";

const CHAPTER_NAV = [
  { id: "intro", label: "00 · Film Banner" },
  ...FEATURED_CHAPTER_PERFUMES.map((p, idx) => ({
    id: p.id,
    label: `0${idx + 1} · ${p.name}`,
  })),
  { id: "cinema", label: "07 · Cinema" },
  { id: "vault", label: "08 · Vault" },
];

export default function AlphadorExperience() {
  const { addToBag, openConcierge } = useStore();
  const anchorsRef = useRef<Map<string, SceneAnchor>>(new Map());
  const dragSessionRef = useRef<{ id: string; lastX: number; lastY: number } | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({ intro: true });
  const [activeNavId, setActiveNavId] = useState<string>("intro");
  const [scrollQ, setScrollQ] = useState<Record<string, number>>({});
  const [pageProgress, setPageProgress] = useState(0);
  const [pointer, setPointer] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragTilt, setDragTilt] = useState<Record<string, { yaw: number; pitch: number }>>({});
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [heroMuted, setHeroMuted] = useState(true);

  const registerAnchor = useCallback(
    (id: SceneAnchor["id"], key: "sectionEl" | "pinEl", el: HTMLElement | null) => {
      const existing = anchorsRef.current.get(id) ?? {
        id,
        sectionEl: null,
        pinEl: null,
        dragYaw: 0,
        dragPitch: 0,
        isDragging: false,
      };
      existing[key] = el;
      anchorsRef.current.set(id, existing);
    },
    []
  );

  useEffect(() => {
    const checkReveal = () => {
      const vh = window.innerHeight;
      const next: Record<string, boolean> = {};
      anchorsRef.current.forEach((anchor, id) => {
        if (!anchor.sectionEl) return;
        const r = anchor.sectionEl.getBoundingClientRect();
        next[id] = r.top < vh * 0.62 && r.bottom > vh * 0.38;
      });
      setRevealedIds(next);

      const docH = document.documentElement.scrollHeight - vh;
      setPageProgress(docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0);
    };

    checkReveal();
    window.addEventListener("scroll", checkReveal, { passive: true });
    window.addEventListener("resize", checkReveal);
    return () => {
      window.removeEventListener("scroll", checkReveal);
      window.removeEventListener("resize", checkReveal);
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setPointer({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const handleStageProgress = useCallback(
    (activeId: string, progressMap: Record<string, number>) => {
      setActiveNavId(activeId);
      setScrollQ(progressMap);
    },
    []
  );

  // Only capture mouse/pen drag so mobile vertical touch scrolling remains 100% native & smooth
  const startDrag = (id: string, e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if ((e.target as HTMLElement).closest("a,button")) return;
    dragSessionRef.current = { id, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const sess = dragSessionRef.current;
    if (!sess) return;
    const dx = e.clientX - sess.lastX;
    const dy = e.clientY - sess.lastY;
    sess.lastX = e.clientX;
    sess.lastY = e.clientY;
    setDragTilt((prev) => {
      const cur = prev[sess.id] ?? { yaw: 0, pitch: 0 };
      return {
        ...prev,
        [sess.id]: {
          yaw: Math.max(-32, Math.min(32, cur.yaw + dx * 0.25)),
          pitch: Math.max(-20, Math.min(20, cur.pitch - dy * 0.2)),
        },
      };
    });
  };

  const endDrag = () => {
    const sess = dragSessionRef.current;
    if (sess) {
      const id = sess.id;
      dragSessionRef.current = null;
      setDragTilt((prev) => ({ ...prev, [id]: { yaw: 0, pitch: 0 } }));
    }
  };

  const toggleHeroPlay = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setHeroPlaying(true);
    } else {
      v.pause();
      setHeroPlaying(false);
    }
  };

  const toggleHeroMute = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setHeroMuted(v.muted);
  };

  return (
    <div className="relative bg-[#050505] text-white">
      {/* Top Crimson Liquid Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-8 z-40 h-[2px] bg-white/5"
      >
        <div
          className="h-full bg-gradient-to-r from-[#d91e36] via-white to-[#d91e36] transition-[width] duration-150 ease-out"
          style={{ width: `${pageProgress * 100}%` }}
        />
      </div>

      {/* Master Single-Context WebGL Atmospheric Canvas (z-10) */}
      <ScrollStageCanvas anchorsRef={anchorsRef} onScrollProgress={handleStageProgress} />

      {/* Subtle fixed film grain */}
      <div className="film-grain pointer-events-none fixed inset-0 z-[18] opacity-20" />

      {/* Right-Edge Glass Chapter Navigation Rail (Desktop XL) */}
      <aside
        aria-label="Chapter progress"
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {CHAPTER_NAV.map((item) => {
          const isActive = activeNavId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-2.5 py-0.5 text-right"
            >
              <span
                className={`text-[9px] uppercase tracking-[0.24em] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-[#d91e36] opacity-100"
                    : "translate-x-1 text-white/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block h-[1px] transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-[#d91e36]"
                    : "w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/75"
                }`}
              />
            </a>
          );
        })}
      </aside>

      {/* ==================== CHAPTER 00: TRANSPARENT GLASSMORPHIC VIDEO HERO BANNER ==================== */}
      <section
        id="intro"
        ref={(el) => registerAnchor("intro", "sectionEl", el)}
        className="relative h-[100svh] md:h-[112vh] bg-[#050505]"
      >
        <div
          ref={(el) => registerAnchor("intro", "pinEl", el)}
          className="sticky top-0 z-20 h-[100svh] w-full overflow-hidden"
        >
          {/* Full-Bleed 1080p Maison Lion Campaign Video — vivid & unobstructed */}
          <video
            ref={heroVideoRef}
            src="/media/editorial/alphador-film.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
          />

          {/* Subtle Transparent Vignette (lets video shine through cleanly!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 65% 45%, rgba(5,5,5,0.12) 0%, rgba(5,5,5,0.52) 68%, rgba(5,5,5,0.88) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent"
          />

          {/* Floating Transparent Glassmorphic Hero Card */}
          <div className="relative z-10 flex h-full items-end px-4 pb-20 pt-24 sm:items-center sm:px-[6vw] sm:pb-12">
            <div
              className={`glass-panel relative w-full max-w-[580px] overflow-hidden p-5 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-9 ${
                revealedIds.intro ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              {/* Animated glass light sheen */}
              <div
                aria-hidden="true"
                className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              />

              <div className="inline-flex items-center gap-2.5 border border-[#d91e36]/50 bg-black/35 px-3 py-1 backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d91e36]" />
                <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-white sm:text-[10px]">
                  Haute Parfumerie · Extrait de Parfum
                </span>
              </div>

              <h1 className="mt-4 font-serif text-[clamp(36px,9vw,78px)] font-normal leading-[0.98] tracking-tight text-white">
                One Spray.
                <em className="block italic text-[#d91e36]">Total Obsession.</em>
              </h1>

              <p className="mt-3.5 max-w-md text-sm font-light leading-relaxed text-white/85 sm:mt-4 sm:text-base">
                Too addictive to be legal. Ten high-concentration Extraits forged in obsidian crystal, crimson fire, and untamed power.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#scarface"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2.5 border border-[#d91e36] bg-[#d91e36]/90 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-[#050505]"
                >
                  Explore Collection <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={openConcierge}
                  className="glass-pill inline-flex min-h-[44px] items-center justify-center gap-2 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-white transition hover:border-[#d91e36] hover:bg-[#d91e36]/25"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#d91e36]" /> Scent Finder
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Floating Glass Controls & Scroll Indicator */}
          <div className="absolute bottom-5 left-4 right-4 z-20 flex items-center justify-between gap-3 sm:bottom-7 sm:left-[6vw] sm:right-[6vw]">
            <div className="glass-pill flex items-center gap-3 px-3.5 py-2 text-[9px] uppercase tracking-[0.28em] text-white/80 sm:text-[10px]">
              <span className="animate-scroll-pulse block h-[1px] w-7 bg-[#d91e36]" />
              <span>Scroll To Discover</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleHeroPlay}
                aria-label={heroPlaying ? "Pause banner film" : "Play banner film"}
                className="glass-pill inline-flex h-9 w-9 items-center justify-center text-white transition hover:border-[#d91e36] hover:text-[#d91e36]"
              >
                {heroPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={toggleHeroMute}
                aria-label={heroMuted ? "Unmute banner film" : "Mute banner film"}
                className="glass-pill inline-flex h-9 items-center gap-1.5 px-3 text-[10px] uppercase tracking-[0.2em] text-white transition hover:border-[#d91e36] hover:text-[#d91e36]"
              >
                {heroMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{heroMuted ? "Sound Off" : "Sound On"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CHAPTERS 01-06: REAL 3D-TILTED ISOLATED BOTTLES IN 3D WORLDS ==================== */}
      {FEATURED_CHAPTER_PERFUMES.map((perfume, idx) => (
        <FeaturedChapter
          key={perfume.id}
          perfume={perfume}
          index={idx + 1}
          isRevealed={Boolean(revealedIds[perfume.id])}
          q={scrollQ[perfume.id] ?? 0}
          pointer={pointer}
          dragOffset={dragTilt[perfume.id] ?? { yaw: 0, pitch: 0 }}
          registerAnchor={registerAnchor}
          onStartDrag={(e) => startDrag(perfume.id, e)}
          onMoveDrag={moveDrag}
          onEndDrag={endDrag}
          onAddToBag={() => addToBag(perfume.slug)}
        />
      ))}

      {/* ==================== CHAPTER 07: LION CINEMA & CAMPAIGN ==================== */}
      <VideoShowcase />

      {/* ==================== CHAPTER 08: COMPLETE 10-SCENT VAULT ==================== */}
      <CollectionVault />
    </div>
  );
}

interface FeaturedChapterProps {
  perfume: Perfume;
  index: number;
  isRevealed: boolean;
  q: number;
  pointer: { x: number; y: number };
  dragOffset: { yaw: number; pitch: number };
  registerAnchor: (id: SceneAnchor["id"], key: "sectionEl" | "pinEl", el: HTMLElement | null) => void;
  onStartDrag: (e: React.PointerEvent<HTMLDivElement>) => void;
  onMoveDrag: (e: React.PointerEvent<HTMLDivElement>) => void;
  onEndDrag: () => void;
  onAddToBag: () => void;
}

function FeaturedChapter({
  perfume,
  index,
  isRevealed,
  q,
  pointer,
  dragOffset,
  registerAnchor,
  onStartDrag,
  onMoveDrag,
  onEndDrag,
  onAddToBag,
}: FeaturedChapterProps) {
  const { visual } = perfume;
  const isScarface = perfume.id === "scarface";
  const isAddyction = perfume.id === "addyction";
  const isVortex = perfume.id === "vortex";
  const isRightCopy = visual.layout === "right";
  const isBottomSplit = visual.layout === "bottom-split";
  const isCenterBottom = visual.layout === "center-bottom";

  // Smooth 3D perspective tilt derived from scroll progress + pointer + drag
  const scrollYaw = Math.sin((q - 0.5) * Math.PI) * 14;
  const scrollLift = (0.5 - q) * 24;
  const rotY = scrollYaw + pointer.x * 16 + dragOffset.yaw;
  const rotX = (0.5 - q) * 6 - pointer.y * 12 + dragOffset.pitch;
  const scale = 0.96 + Math.sin(q * Math.PI) * 0.08;

  // Desktop bottle horizontal alignment; on mobile we always dock cleanly in the upper stage above the glass card!
  const desktopBottleAlign = isAddyction
    ? "md:items-center md:justify-center md:pb-32"
    : isVortex
    ? "md:items-center md:justify-center md:pb-36"
    : isRightCopy
    ? "md:items-center md:justify-start md:pl-[11vw] md:pb-0"
    : "md:items-center md:justify-end md:pr-[11vw] md:pb-0";

  return (
    <section
      id={perfume.id}
      ref={(el) => registerAnchor(perfume.id, "sectionEl", el)}
      className="relative h-[145vh] md:h-[200vh]"
      style={{ background: visual.ambientBg }}
    >
      {/* LAYER 0: Sticky backdrop (blinds, lab grid, astrolabe frame, watermarks) BEHIND 3D canvas (z-10) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          ref={(el) => registerAnchor(perfume.id, "pinEl", el)}
          className="sticky top-0 h-[100svh] w-full overflow-hidden"
        >
          {isScarface ? (
            <div
              aria-hidden="true"
              className="absolute -inset-[40%] opacity-55"
              style={{
                transform: `rotate(-18deg) translateY(${q * 110}px)`,
                background:
                  "repeating-linear-gradient(transparent 0 46px, rgba(217,30,54,0.18) 58px 92px, transparent 104px)",
                maskImage: "radial-gradient(circle at 65% 50%, #000, transparent 58%)",
              }}
            />
          ) : null}

          {perfume.id === "lethal" ? (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle, rgba(217,30,54,0.22) 1px, transparent 1.5px) 0 0 / 34px 34px",
                maskImage: "linear-gradient(90deg, #000, transparent 72%)",
              }}
            />
          ) : null}

          {perfume.id === "regal" ? (
            <div
              aria-hidden="true"
              className="absolute inset-x-[2.5vw] bottom-6 top-24 border border-double border-white/20"
            />
          ) : null}

          {visual.hasWatermark && visual.watermarkStyle === "italic" ? (
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[15vh] text-center font-serif text-[16vw] italic leading-none text-white/85 md:top-[13vh] md:text-[13.5vw]"
            >
              {perfume.name}
            </div>
          ) : null}

          {visual.hasWatermark && visual.watermarkStyle === "vertical" ? (
            <div
              aria-hidden="true"
              className="absolute left-[2vw] top-1/2 -translate-y-1/2 rotate-180 font-sans text-[7vh] font-semibold tracking-[0.14em] text-transparent sm:text-[11vh]"
              style={{
                writingMode: "vertical-rl",
                WebkitTextStroke: "1px rgba(255,255,255,0.25)",
              }}
            >
              {perfume.name}
            </div>
          ) : null}
        </div>
      </div>

      {/* LAYER 15: Real Isolated Transparent 3D-Tilted Bottle Cutout */}
      <div className="pointer-events-none absolute inset-0 z-[15]">
        <div
          className={`sticky top-0 flex h-[100svh] w-full items-start justify-center overflow-hidden pt-24 ${desktopBottleAlign}`}
          style={{ perspective: "1400px" }}
        >
          <div
            className="relative flex h-[34svh] w-[58vw] max-w-[380px] items-center justify-center transition-transform duration-150 ease-out sm:h-[42svh] md:h-[62vh] md:w-[36vw]"
            style={{
              transform: `translate3d(0, ${scrollLift}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={perfume.cutoutImage}
              alt={`${perfume.name} Extrait de Parfum bottle`}
              className="max-h-full max-w-full select-none object-contain"
              style={{
                filter: `drop-shadow(0 28px 52px rgba(0,0,0,0.92)) drop-shadow(0 0 38px ${visual.accent}44)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* LAYER 20: Sticky foreground (Glassmorphic copy card, CTAs, touch-pan-y safe drag) */}
      <div
        onPointerDown={onStartDrag}
        onPointerMove={onMoveDrag}
        onPointerUp={onEndDrag}
        onPointerCancel={onEndDrag}
        className="sticky top-0 z-20 flex h-[100svh] w-full touch-pan-y flex-col justify-end overflow-hidden px-4 pb-5 pt-24 md:block md:cursor-grab md:p-0 md:active:cursor-grabbing"
      >
        {/* Chapter Counter Top-Left */}
        <div className="pointer-events-none absolute left-4 top-24 flex items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-white/75 md:left-[6vw] md:top-28">
          <span className="font-medium text-[#d91e36]">0{index}</span>
          <span className="h-[1px] w-5 bg-white/30" />
          <span>{perfume.collection}</span>
        </div>

        {/* Interactive Drag Indicator Top-Right (Desktop) */}
        <div className="glass-pill pointer-events-none absolute right-[6vw] top-28 hidden items-center gap-2 px-3 py-1.5 text-[9px] uppercase tracking-[0.24em] text-white/75 lg:flex">
          <MoveHorizontal className="h-3.5 w-3.5 text-[#d91e36]" />
          <span>Drag Bottle To Tilt 3D</span>
        </div>

        {/* Copy Card: Frosted Glass on Mobile (zero overlap!), Editorial Glass on Desktop */}
        <div
          className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isRevealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          } glass-panel p-4 sm:p-6 md:static md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none ${
            isBottomSplit
              ? "md:glass-panel md:absolute md:inset-x-[6vw] md:bottom-[5vh] md:flex md:flex-row md:items-end md:justify-between md:gap-6 md:p-7"
              : isCenterBottom
              ? "md:glass-panel md:absolute md:inset-x-[6vw] md:bottom-[5vh] md:mx-auto md:max-w-2xl md:p-7 md:text-center"
              : isRightCopy
              ? "md:glass-panel md:absolute md:right-[6vw] md:top-1/2 md:max-w-[38vw] md:-translate-y-1/2 md:p-8 md:text-right"
              : "md:glass-panel md:absolute md:left-[6vw] md:top-1/2 md:max-w-[40vw] md:-translate-y-1/2 md:p-8 md:text-left"
          }`}
        >
          <div className={isScarface ? "md:border-l-2 md:border-[#d91e36] md:pl-6" : ""}>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#d91e36] sm:text-[11px]">
              {visual.kickerLabel}
            </p>
            <h2
              className={
                isAddyction
                  ? "sr-only"
                  : `mt-1.5 leading-[0.98] text-white sm:mt-2.5 ${
                      isScarface
                        ? "font-sans text-3xl font-semibold uppercase tracking-tight sm:text-5xl md:text-[clamp(44px,5.2vw,84px)]"
                        : isVortex
                        ? "font-sans text-3xl font-light tracking-[0.34em] sm:text-5xl md:text-[clamp(34px,4.8vw,72px)]"
                        : perfume.id === "assassin"
                        ? "font-serif text-3xl italic sm:text-5xl md:text-[clamp(42px,5vw,76px)]"
                        : "font-serif text-3xl font-normal sm:text-5xl md:text-[clamp(42px,5vw,76px)]"
                    }`
              }
            >
              {perfume.name}
            </h2>

            <p className="mt-1.5 text-[11px] uppercase tracking-[0.22em] text-white/90 sm:mt-2.5 sm:text-xs">
              {perfume.tagline}
            </p>
            <p
              className={`mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/70 sm:mt-2 sm:line-clamp-none sm:text-sm ${
                isCenterBottom
                  ? "md:mx-auto md:max-w-md"
                  : isRightCopy
                  ? "md:ml-auto md:mr-0 md:max-w-md"
                  : "md:max-w-md"
              }`}
            >
              {perfume.poeticLine}
            </p>

            {/* Olfactory Triad Glass Micro-Pills */}
            <div
              className={`mt-3 flex flex-wrap gap-1.5 sm:mt-4 ${
                isCenterBottom
                  ? "md:justify-center"
                  : isRightCopy
                  ? "md:justify-end"
                  : "md:justify-start"
              }`}
            >
              {[perfume.notes.top[0], perfume.notes.heart[0], perfume.notes.base[0]].map(
                (note) => (
                  <span
                    key={note}
                    className="glass-pill px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-white/85 sm:text-[10px]"
                  >
                    {note}
                  </span>
                )
              )}
            </div>

            {!isBottomSplit ? (
              <div
                className={`mt-4 flex flex-wrap items-center justify-between gap-3 sm:mt-6 md:justify-start ${
                  isCenterBottom
                    ? "md:justify-center"
                    : isRightCopy
                    ? "md:justify-end"
                    : "md:justify-start"
                }`}
              >
                <span className="font-serif text-xl text-white sm:text-2xl">
                  Rs. {perfume.priceFormatted}
                </span>
                <div className="flex items-center gap-2.5">
                  <Link
                    href={`/products/${perfume.slug}`}
                    className="inline-flex min-h-[42px] items-center justify-center border border-[#d91e36] bg-black/50 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md transition hover:bg-[#d91e36] sm:px-6 sm:text-[11px]"
                  >
                    Discover
                  </Link>
                  <button
                    type="button"
                    onClick={onAddToBag}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 bg-white px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#050505] transition hover:bg-[#d91e36] hover:text-white"
                  >
                    <ShoppingBag className="h-3 w-3" /> Add
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {isBottomSplit ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 md:mt-0">
              <span className="font-serif text-xl text-white sm:text-2xl">
                Rs. {perfume.priceFormatted}
              </span>
              <div className="flex items-center gap-2.5">
                <Link
                  href={`/products/${perfume.slug}`}
                  className="inline-flex min-h-[42px] items-center justify-center border border-[#d91e36] bg-black/50 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md transition hover:bg-[#d91e36] sm:px-6 sm:text-[11px]"
                >
                  Discover
                </Link>
                <button
                  type="button"
                  onClick={onAddToBag}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 bg-white px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#050505] transition hover:bg-[#d91e36] hover:text-white"
                >
                  <ShoppingBag className="h-3 w-3" /> Add
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
