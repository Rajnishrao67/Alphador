"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShoppingBag, MoveHorizontal } from "lucide-react";
import { FEATURED_CHAPTER_PERFUMES, type Perfume } from "@/data/perfumes";
import { useStore } from "@/context/StoreContext";
import ScrollStageCanvas, { type SceneAnchor } from "./three/ScrollStageCanvas";
import VideoShowcase from "./VideoShowcase";
import CollectionVault from "./CollectionVault";

const CHAPTER_NAV = [
  { id: "intro", label: "00 · Intro" },
  ...FEATURED_CHAPTER_PERFUMES.map((p, idx) => ({
    id: p.id,
    label: `0${idx + 1} · ${p.name}`,
  })),
  { id: "cinema", label: "07 · Film" },
  { id: "vault", label: "08 · Vault" },
];

export default function AlphadorExperience() {
  const { addToBag, openConcierge } = useStore();
  const anchorsRef = useRef<Map<string, SceneAnchor>>(new Map());
  const dragSessionRef = useRef<{ id: string; lastX: number; lastY: number } | null>(null);

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({ intro: true });
  const [activeNavId, setActiveNavId] = useState<string>("intro");
  const [scrollQ, setScrollQ] = useState<Record<string, number>>({});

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

  // Reveal copy & track active section on scroll
  useEffect(() => {
    const checkReveal = () => {
      const vh = window.innerHeight;
      const next: Record<string, boolean> = {};
      anchorsRef.current.forEach((anchor, id) => {
        if (!anchor.sectionEl) return;
        const r = anchor.sectionEl.getBoundingClientRect();
        next[id] = r.top < vh * 0.48 && r.bottom > vh * 0.55;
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

  const handleStageProgress = useCallback(
    (activeId: string, progressMap: Record<string, number>) => {
      setActiveNavId(activeId);
      setScrollQ(progressMap);
    },
    []
  );

  const startDrag = (id: string, e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    const anchor = anchorsRef.current.get(id);
    if (!anchor) return;
    anchor.isDragging = true;
    dragSessionRef.current = { id, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const sess = dragSessionRef.current;
    if (!sess) return;
    const anchor = anchorsRef.current.get(sess.id);
    if (!anchor) return;
    const dx = e.clientX - sess.lastX;
    const dy = e.clientY - sess.lastY;
    sess.lastX = e.clientX;
    sess.lastY = e.clientY;
    anchor.dragYaw += dx * 0.008;
    anchor.dragPitch = Math.max(-0.45, Math.min(0.45, anchor.dragPitch + dy * 0.006));
  };

  const endDrag = () => {
    const sess = dragSessionRef.current;
    if (sess) {
      const anchor = anchorsRef.current.get(sess.id);
      if (anchor) anchor.isDragging = false;
      dragSessionRef.current = null;
    }
  };

  return (
    <div className="relative bg-[#050505] text-[#f1ece2]">
      {/* Master Single-Context WebGL Scissor Canvas (z-10) */}
      <ScrollStageCanvas anchorsRef={anchorsRef} onScrollProgress={handleStageProgress} />

      {/* Subtle fixed film grain */}
      <div className="film-grain pointer-events-none fixed inset-0 z-[15] opacity-25" />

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
                    ? "translate-x-0 text-[#c9a45c] opacity-100"
                    : "translate-x-1 text-[#9b958a] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block h-[1px] transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-[#c9a45c]"
                    : "w-3 bg-[#f1ece2]/25 group-hover:w-5 group-hover:bg-[#f1ece2]/70"
                }`}
              />
            </a>
          );
        })}
      </aside>

      {/* ==================== CHAPTER 00: INTRO ==================== */}
      <section
        id="intro"
        ref={(el) => registerAnchor("intro", "sectionEl", el)}
        className="relative h-[165vh]"
        style={{
          background:
            "radial-gradient(ellipse 46% 62% at 72% 52%, rgba(201,164,92,0.16), transparent 72%)",
        }}
      >
        {/* Background sticky pin anchor at z-0 */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div
            ref={(el) => registerAnchor("intro", "pinEl", el)}
            className="sticky top-0 h-[100svh] w-full overflow-hidden"
          />
        </div>

        {/* Foreground sticky copy & drag layer at z-20 (above 3D canvas z-10) */}
        <div
          onPointerDown={(e) => startDrag("intro", e)}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="sticky top-0 z-20 h-[100svh] w-full cursor-grab overflow-hidden active:cursor-grabbing"
        >
          <div
            className={`relative flex h-full flex-col justify-center px-[6vw] pt-20 transition-all duration-700 ${
              revealedIds.intro ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="max-w-2xl">
              <p className="mb-4 text-[11px] uppercase tracking-[0.34em] text-[#c9a45c]">
                The air is about to get dangerous
              </p>
              <h1 className="font-serif text-[clamp(44px,6.4vw,102px)] font-normal leading-[1.02]">
                One Spray.
                <em className="block italic text-[#c9a45c]">Total Obsession.</em>
              </h1>
              <p className="mt-5 max-w-md text-base text-[#9b958a] sm:text-lg">
                Too addictive to be legal. Ten high-concentration Extraits de Parfum forged in obsidian glass and 24K gold.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#scarface"
                  className="inline-flex items-center gap-2.5 border border-[#c9a45c] bg-[#c9a45c] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#050505] transition hover:bg-[#e6c67e]"
                >
                  Enter The 3D Experience <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={openConcierge}
                  className="inline-flex items-center gap-2 border border-[#f1ece2]/25 bg-[#050505]/70 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#f1ece2] backdrop-blur-md transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#c9a45c]" /> Find Your Scent
                </button>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-7 left-[6vw] right-[6vw] flex items-center justify-between text-[10px] uppercase tracking-[0.32em] text-[#9b958a]">
            <span>Scroll To Discover</span>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#c9a45c]" /> Drag Any 3D Bottle To Spin
            </span>
          </div>
        </div>
      </section>

      {/* ==================== CHAPTERS 01-06: IMMERSIVE 3D WORLDS ==================== */}
      {FEATURED_CHAPTER_PERFUMES.map((perfume, idx) => (
        <FeaturedChapter
          key={perfume.id}
          perfume={perfume}
          index={idx + 1}
          isRevealed={Boolean(revealedIds[perfume.id])}
          q={scrollQ[perfume.id] ?? 0}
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

  return (
    <section
      id={perfume.id}
      ref={(el) => registerAnchor(perfume.id, "sectionEl", el)}
      className="relative h-[225vh]"
      style={{ background: visual.ambientBg }}
    >
      {/* LAYER 0: Sticky backdrop (video, architectural blinds, watermarks) BEHIND 3D canvas (z-10) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          ref={(el) => registerAnchor(perfume.id, "pinEl", el)}
          className="sticky top-0 h-[100svh] w-full overflow-hidden"
        >
          {isScarface ? (
            <div className="absolute inset-0 overflow-hidden">
              <video
                src="/media/editorial/alphador-film.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover opacity-30 mix-blend-screen"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 68% 50%, rgba(227,154,59,0.08), rgba(5,5,5,0.92) 72%)",
                }}
              />
            </div>
          ) : null}

          {isScarface ? (
            <div
              aria-hidden="true"
              className="absolute -inset-[40%] opacity-65"
              style={{
                transform: `rotate(-18deg) translateY(${q * 110}px)`,
                background:
                  "repeating-linear-gradient(transparent 0 46px, rgba(227,154,59,0.14) 58px 92px, transparent 104px)",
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
                  "radial-gradient(circle, rgba(143,224,90,0.16) 1px, transparent 1.5px) 0 0 / 34px 34px",
                maskImage: "linear-gradient(90deg, #000, transparent 72%)",
              }}
            />
          ) : null}

          {perfume.id === "regal" ? (
            <div
              aria-hidden="true"
              className="absolute inset-x-[2.5vw] bottom-6 top-24 border-2 border-double border-[#d8bd7a]/35"
            />
          ) : null}

          {visual.hasWatermark && visual.watermarkStyle === "italic" ? (
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[14vh] text-center font-serif text-[16vw] italic leading-none text-[#f1ece2]/90 sm:text-[14vw]"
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
                WebkitTextStroke: "1px rgba(255,255,255,0.32)",
              }}
            >
              {perfume.name}
            </div>
          ) : null}
        </div>
      </div>

      {/* LAYER 20: Sticky foreground (scrim, copy, CTAs, thumbnail) ABOVE 3D canvas (z-10) */}
      <div
        onPointerDown={onStartDrag}
        onPointerMove={onMoveDrag}
        onPointerUp={onEndDrag}
        onPointerCancel={onEndDrag}
        className="sticky top-0 z-20 h-[100svh] w-full cursor-grab overflow-hidden active:cursor-grabbing"
      >
        {/* Bottom scrim for Addyction & Vortex text clarity */}
        {isAddyction || isVortex ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[54%] bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent"
          />
        ) : null}

        {/* Chapter Counter Top-Left */}
        <div className="pointer-events-none absolute left-[6vw] top-28 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#f1ece2]/65">
          <span style={{ color: visual.accent }}>0{index}</span>
          <span className="h-[1px] w-6 bg-[#f1ece2]/25" />
          <span>{perfume.collection}</span>
        </div>

        {/* Copy Container */}
        <div
          className={`absolute transition-all duration-700 ${
            isRevealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          } ${
            isBottomSplit
              ? "inset-x-[6vw] bottom-[6vh] flex flex-col justify-between gap-6 md:flex-row md:items-end"
              : isCenterBottom
              ? "inset-x-[6vw] bottom-[6vh] mx-auto max-w-2xl text-center"
              : isRightCopy
              ? "inset-x-[6vw] bottom-[6vh] text-center md:inset-x-auto md:bottom-auto md:right-[7vw] md:top-1/2 md:max-w-[38vw] md:-translate-y-1/2 md:text-right"
              : "inset-x-[6vw] bottom-[6vh] text-center md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-1/2 md:max-w-[40vw] md:-translate-y-1/2 md:text-left"
          }`}
        >
          <div className={isScarface ? "md:border-l-2 md:border-[#e39a3b] md:pl-7" : ""}>
            <p
              className="text-[11px] uppercase tracking-[0.3em]"
              style={{ color: visual.accent }}
            >
              {visual.kickerLabel}
            </p>
            <h2
              className={
                isAddyction
                  ? "sr-only"
                  : `mt-2.5 leading-[0.98] ${
                      isScarface
                        ? "font-sans text-[clamp(44px,7vw,112px)] font-semibold uppercase tracking-tight"
                        : isVortex
                        ? "font-sans text-[clamp(36px,6vw,88px)] font-light tracking-[0.42em]"
                        : perfume.id === "assassin"
                        ? "font-serif text-[clamp(42px,6vw,92px)] italic"
                        : "font-serif text-[clamp(42px,6.2vw,96px)] font-normal"
                    }`
              }
              style={
                perfume.id === "lethal"
                  ? { textShadow: "0 0 38px rgba(143,224,90,0.35)" }
                  : undefined
              }
            >
              {perfume.name}
            </h2>

            <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#f1ece2]/90 sm:text-sm">
              {perfume.tagline}
            </p>
            <p
              className={`mt-2 max-w-md text-xs leading-relaxed text-[#9b958a] sm:text-sm ${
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
                    className="border border-[#f1ece2]/15 bg-[#050505]/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#f1ece2]/85 backdrop-blur-sm"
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
                <span className="font-serif text-2xl text-[#f1ece2]">
                  Rs. {perfume.priceFormatted}
                </span>
                <Link
                  href={`/products/${perfume.slug}`}
                  className="border bg-[#050505]/70 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] backdrop-blur-md transition"
                  style={{ borderColor: visual.accent, color: "#f1ece2" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = visual.accent;
                    e.currentTarget.style.color = "#050505";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(5,5,5,0.7)";
                    e.currentTarget.style.color = "#f1ece2";
                  }}
                >
                  Discover
                </Link>
                <button
                  type="button"
                  onClick={onAddToBag}
                  className="inline-flex items-center gap-1.5 border border-[#f1ece2]/20 bg-[#050505]/80 px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-[#f1ece2] backdrop-blur-md transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                >
                  <ShoppingBag className="h-3 w-3" /> Add
                </button>
              </div>
            ) : null}
          </div>

          {isBottomSplit ? (
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-serif text-2xl text-[#f1ece2]">
                Rs. {perfume.priceFormatted}
              </span>
              <Link
                href={`/products/${perfume.slug}`}
                className="border bg-[#050505]/70 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] backdrop-blur-md transition"
                style={{ borderColor: visual.accent, color: "#f1ece2" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = visual.accent;
                  e.currentTarget.style.color = "#050505";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(5,5,5,0.7)";
                  e.currentTarget.style.color = "#f1ece2";
                }}
              >
                Discover
              </Link>
              <button
                type="button"
                onClick={onAddToBag}
                className="inline-flex items-center gap-1.5 border border-[#f1ece2]/20 bg-[#050505]/80 px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-[#f1ece2] backdrop-blur-md transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
              >
                <ShoppingBag className="h-3 w-3" /> Add
              </button>
            </div>
          ) : null}
        </div>

        {/* Real Bottle Editorial Thumbnail Card */}
        <Link
          href={`/products/${perfume.slug}`}
          className={`group absolute hidden overflow-hidden border border-[#f1ece2]/25 bg-[#050505]/80 p-1.5 backdrop-blur-md transition duration-500 hover:border-[#c9a45c] lg:block ${
            isAddyction
              ? "right-[6vw] top-[44%]"
              : isVortex
              ? "bottom-[6vh] right-[6vw]"
              : isRightCopy
              ? "bottom-[6vh] left-[6vw]"
              : "bottom-[6vh] right-[6vw]"
          }`}
          title={`View ${perfume.name} Studio`}
        >
          <div className="relative h-32 w-24 overflow-hidden">
            <Image
              src={perfume.image}
              alt={`${perfume.name} bottle`}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <p className="mt-1.5 text-center text-[9px] uppercase tracking-[0.22em] text-[#f1ece2]/75 group-hover:text-[#c9a45c]">
            Real Flacon
          </p>
        </Link>
      </div>
    </section>
  );
}
