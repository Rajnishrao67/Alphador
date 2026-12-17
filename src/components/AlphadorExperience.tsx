"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShoppingBag, MoveHorizontal, Volume2, VolumeX, Play, Pause } from "lucide-react";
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
        next[id] = r.top < vh * 0.55 && r.bottom > vh * 0.45;
      });
      setRevealedIds(next);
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

  const startDrag = (id: string, e: React.PointerEvent<HTMLDivElement>) => {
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
      {/* Master Single-Context WebGL Atmospheric Canvas (z-10) */}
      <ScrollStageCanvas anchorsRef={anchorsRef} onScrollProgress={handleStageProgress} />

      {/* Subtle fixed film grain */}
      <div className="film-grain pointer-events-none fixed inset-0 z-[18] opacity-25" />

      {/* Right-Edge Chapter Navigation Rail */}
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

      {/* ==================== CHAPTER 00: PREMIUM FULL-BLEED VIDEO HERO BANNER ==================== */}
      <section
        id="intro"
        ref={(el) => registerAnchor("intro", "sectionEl", el)}
        className="relative h-[115vh] min-h-[720px] bg-[#050505]"
      >
        <div
          ref={(el) => registerAnchor("intro", "pinEl", el)}
          className="sticky top-0 z-20 h-[100svh] w-full overflow-hidden"
        >
          {/* Full-Bleed 1080p Maison Lion Campaign Video */}
          <video
            ref={heroVideoRef}
            src="/media/editorial/alphador-film.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center"
          />

          {/* Cinematic Obsidian & Crimson Vignette Layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.68) 44%, rgba(5,5,5,0.22) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 60% at 15% 65%, rgba(217,30,54,0.22), transparent 65%), linear-gradient(180deg, rgba(5,5,5,0.65) 0%, transparent 25%, transparent 70%, #050505 100%)",
            }}
          />

          {/* Editorial Hero Typography */}
          <div
            className={`relative z-10 flex h-full flex-col justify-center px-[6vw] pt-24 transition-all duration-700 ${
              revealedIds.intro ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-3 border border-[#d91e36]/50 bg-[#050505]/70 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d91e36]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-white">
                  Haute Parfumerie · Extrait de Parfum
                </span>
              </div>

              <h1 className="font-serif text-[clamp(46px,6.6vw,106px)] font-normal leading-[1.0] tracking-tight text-white">
                One Spray.
                <em className="block italic text-[#d91e36]">Total Obsession.</em>
              </h1>

              <p className="mt-5 max-w-md text-base font-light leading-relaxed text-white/75 sm:text-lg">
                Too addictive to be legal. Ten high-concentration Extraits forged in obsidian crystal, crimson fire, and untamed power.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#scarface"
                  className="inline-flex items-center gap-2.5 border border-[#d91e36] bg-[#d91e36] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-white transition hover:bg-white hover:text-[#050505] hover:border-white"
                >
                  Explore The Collection <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={openConcierge}
                  className="inline-flex items-center gap-2 border border-white/30 bg-[#050505]/70 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white backdrop-blur-md transition hover:border-[#d91e36] hover:bg-[#d91e36]/15"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#d91e36]" /> Scent Finder
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Scroll Hint + Video Audio/Play Controls */}
          <div className="absolute bottom-7 left-[6vw] right-[6vw] z-20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-white/65">
              <span className="h-[1px] w-8 bg-[#d91e36]" />
              <span>Scroll To Enter The Atelier</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleHeroPlay}
                aria-label={heroPlaying ? "Pause banner film" : "Play banner film"}
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#050505]/70 text-white backdrop-blur-md transition hover:border-[#d91e36] hover:text-[#d91e36]"
              >
                {heroPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={toggleHeroMute}
                aria-label={heroMuted ? "Unmute banner film" : "Mute banner film"}
                className="inline-flex h-9 items-center gap-1.5 border border-white/25 bg-[#050505]/70 px-3 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:border-[#d91e36] hover:text-[#d91e36]"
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
  const scrollLift = (0.5 - q) * 28;
  const rotY = scrollYaw + pointer.x * 16 + dragOffset.yaw;
  const rotX = (0.5 - q) * 6 - pointer.y * 12 + dragOffset.pitch;
  const scale = 0.96 + Math.sin(q * Math.PI) * 0.08;

  // Desktop bottle horizontal alignment matching copy side
  const bottleAlignClass = isAddyction
    ? "items-center justify-center pb-24"
    : isVortex
    ? "items-center justify-center pb-28"
    : isRightCopy
    ? "items-center justify-center md:justify-start md:pl-[12vw]"
    : "items-center justify-center md:justify-end md:pr-[12vw]";

  return (
    <section
      id={perfume.id}
      ref={(el) => registerAnchor(perfume.id, "sectionEl", el)}
      className="relative h-[205vh]"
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
              className="absolute inset-x-[2.5vw] bottom-6 top-24 border-2 border-double border-white/20"
            />
          ) : null}

          {visual.hasWatermark && visual.watermarkStyle === "italic" ? (
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[13vh] text-center font-serif text-[15vw] italic leading-none text-white/90 sm:text-[13.5vw]"
            >
              {perfume.name}
            </div>
          ) : null}

          {visual.hasWatermark && visual.watermarkStyle === "vertical" ? (
            <div
              aria-hidden="true"
              className="absolute left-[2vw] top-1/2 -translate-y-1/2 rotate-180 font-sans text-[9vh] font-semibold tracking-[0.14em] text-transparent sm:text-[12vh]"
              style={{
                writingMode: "vertical-rl",
                WebkitTextStroke: "1px rgba(255,255,255,0.28)",
              }}
            >
              {perfume.name}
            </div>
          ) : null}
        </div>
      </div>

      {/* LAYER 15: Real Isolated Transparent 3D-Tilted Bottle Cutout (Between WebGL world z-10 & Copy z-20) */}
      <div className="pointer-events-none absolute inset-0 z-[15]">
        <div
          className={`sticky top-0 flex h-[100svh] w-full overflow-hidden ${bottleAlignClass}`}
          style={{ perspective: "1400px" }}
        >
          <div
            className="relative flex h-[48vh] w-[62vw] max-w-[390px] items-center justify-center transition-transform duration-150 ease-out sm:h-[58vh] md:h-[64vh] md:w-[36vw]"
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

      {/* LAYER 20: Sticky foreground (scrim, copy, CTAs, drag zone) ABOVE bottle */}
      <div
        onPointerDown={onStartDrag}
        onPointerMove={onMoveDrag}
        onPointerUp={onEndDrag}
        onPointerCancel={onEndDrag}
        className="sticky top-0 z-20 h-[100svh] w-full cursor-grab overflow-hidden active:cursor-grabbing"
      >
        {/* Bottom scrim for text clarity */}
        {isAddyction || isVortex ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[56%] bg-gradient-to-t from-[#050505] via-[#050505]/85 to-transparent"
          />
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[68%] bg-gradient-to-t from-[#050505]/90 to-transparent md:hidden"
          />
        )}

        {/* Chapter Counter Top-Left */}
        <div className="pointer-events-none absolute left-[6vw] top-28 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/70">
          <span className="font-medium text-[#d91e36]">0{index}</span>
          <span className="h-[1px] w-6 bg-white/30" />
          <span>{perfume.collection}</span>
        </div>

        {/* Interactive Drag Indicator Top-Right */}
        <div className="pointer-events-none absolute right-[6vw] top-28 hidden items-center gap-2 text-[9px] uppercase tracking-[0.26em] text-white/50 lg:flex">
          <MoveHorizontal className="h-3.5 w-3.5 text-[#d91e36]" />
          <span>Drag Bottle To Tilt 3D</span>
        </div>

        {/* Copy Container */}
        <div
          className={`absolute transition-all duration-700 ${
            isRevealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          } ${
            isBottomSplit
              ? "inset-x-[6vw] bottom-[5vh] flex flex-col justify-between gap-6 md:flex-row md:items-end"
              : isCenterBottom
              ? "inset-x-[6vw] bottom-[5vh] mx-auto max-w-2xl text-center"
              : isRightCopy
              ? "inset-x-[6vw] bottom-[5vh] text-center md:inset-x-auto md:bottom-auto md:right-[7vw] md:top-1/2 md:max-w-[38vw] md:-translate-y-1/2 md:text-right"
              : "inset-x-[6vw] bottom-[5vh] text-center md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-1/2 md:max-w-[40vw] md:-translate-y-1/2 md:text-left"
          }`}
        >
          <div className={isScarface ? "md:border-l-2 md:border-[#d91e36] md:pl-7" : ""}>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#d91e36]">
              {visual.kickerLabel}
            </p>
            <h2
              className={
                isAddyction
                  ? "sr-only"
                  : `mt-2.5 leading-[0.98] text-white ${
                      isScarface
                        ? "font-sans text-[clamp(44px,7vw,110px)] font-semibold uppercase tracking-tight"
                        : isVortex
                        ? "font-sans text-[clamp(36px,6vw,88px)] font-light tracking-[0.42em]"
                        : perfume.id === "assassin"
                        ? "font-serif text-[clamp(42px,6vw,92px)] italic"
                        : "font-serif text-[clamp(42px,6.2vw,96px)] font-normal"
                    }`
              }
            >
              {perfume.name}
            </h2>

            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-white/90 sm:text-sm">
              {perfume.tagline}
            </p>
            <p
              className={`mt-2 max-w-md text-xs leading-relaxed text-[#a6a2a2] sm:text-sm ${
                isCenterBottom
                  ? "mx-auto"
                  : isRightCopy
                  ? "mx-auto md:ml-auto md:mr-0"
                  : "mx-auto md:mx-0"
              }`}
            >
              {perfume.poeticLine}
            </p>

            {/* Olfactory Triad Micro-Pills */}
            <div
              className={`mt-4 hidden flex-wrap gap-1.5 sm:flex ${
                isCenterBottom
                  ? "justify-center"
                  : isRightCopy
                  ? "md:justify-end"
                  : "justify-start"
              }`}
            >
              {[perfume.notes.top[0], perfume.notes.heart[0], perfume.notes.base[0]].map(
                (note) => (
                  <span
                    key={note}
                    className="border border-white/15 bg-[#050505]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm"
                  >
                    {note}
                  </span>
                )
              )}
            </div>

            {!isBottomSplit ? (
              <div
                className={`mt-6 flex flex-wrap items-center gap-4 ${
                  isCenterBottom
                    ? "justify-center"
                    : isRightCopy
                    ? "justify-center md:justify-end"
                    : "justify-center md:justify-start"
                }`}
              >
                <span className="font-serif text-2xl text-white">
                  Rs. {perfume.priceFormatted}
                </span>
                <Link
                  href={`/products/${perfume.slug}`}
                  className="border border-[#d91e36] bg-[#050505]/80 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md transition hover:bg-[#d91e36]"
                >
                  Discover
                </Link>
                <button
                  type="button"
                  onClick={onAddToBag}
                  className="inline-flex items-center gap-1.5 border border-white/25 bg-white px-4 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#050505] transition hover:bg-[#d91e36] hover:border-[#d91e36] hover:text-white"
                >
                  <ShoppingBag className="h-3 w-3" /> Add
                </button>
              </div>
            ) : null}
          </div>

          {isBottomSplit ? (
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-serif text-2xl text-white">
                Rs. {perfume.priceFormatted}
              </span>
              <Link
                href={`/products/${perfume.slug}`}
                className="border border-[#d91e36] bg-[#050505]/80 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-md transition hover:bg-[#d91e36]"
              >
                Discover
              </Link>
              <button
                type="button"
                onClick={onAddToBag}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-white px-4 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#050505] transition hover:bg-[#d91e36] hover:border-[#d91e36] hover:text-white"
              >
                <ShoppingBag className="h-3 w-3" /> Add
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
