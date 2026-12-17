"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Pause, Volume2, VolumeX, ArrowRight } from "lucide-react";

const CAMPAIGN_FRAMES = [
  {
    src: "/media/editorial/campaign-1.png",
    title: "SCARFACE · SOVEREIGN FIRE",
    slug: "scarface",
    caption: "Inspired by the spirit of the lion — authority that commands the room.",
  },
  {
    src: "/media/editorial/hero-banner.png",
    title: "VELVET VANILLA · CASHMERE",
    slug: "velvet-vanilla",
    caption: "Warm skin. Soft fabric. An intimate secret held close.",
  },
  {
    src: "/media/editorial/campaign-3.png",
    title: "ECLIPSE · LONDON AFTER DARK",
    slug: "eclipse",
    caption: "The city turns pink, then disappears into midnight sapphire velvet.",
  },
  {
    src: "/media/editorial/campaign-2.png",
    title: "AURA · BEYOND THE KNOWN",
    slug: "aura",
    caption: "First light crossing an untamed horizon of frankincense and oud.",
  },
];

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section
      id="cinema"
      className="relative z-20 border-t border-[#f1ece2]/10 bg-[#050505] px-[6vw] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#c9a45c]">
              Maison Cinema &amp; Campaign
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl">
              The Spirit of the Lion
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9b958a]">
            Crafted in small batches at Extrait de Parfum concentration. Every flacon is a sculpted artifact—heavy crystal, faceted diamond crowns, and rare resins that linger past dawn.
          </p>
        </div>

        {/* Widescreen Hero Cinema Film */}
        <div className="relative mt-12 overflow-hidden border border-[#c9a45c]/25 bg-[#090807]">
          <div className="relative aspect-[16/9] w-full max-h-[680px]">
            <video
              ref={videoRef}
              src="/media/editorial/alphador-film.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/70 via-transparent to-transparent" />

            {/* Overlay story */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 sm:bottom-10 sm:left-10 sm:right-10 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a45c]">
                  Official Film · Alpha Collection
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-[#f1ece2] sm:text-4xl">
                  SCARFACE — The Throne After Midnight
                </h3>
                <p className="mt-2 max-w-lg text-xs text-[#f1ece2]/75 sm:text-sm">
                  Saffron, smoked rose petals, dried plum, leather resin &amp; royal oud.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause film" : "Play film"}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#f1ece2]/25 bg-[#050505]/75 text-[#f1ece2] backdrop-blur-md transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute film" : "Mute film"}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#f1ece2]/25 bg-[#050505]/75 text-[#f1ece2] backdrop-blur-md transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <Link
                  href="/products/scarface"
                  className="inline-flex items-center gap-2 border border-[#c9a45c] bg-[#c9a45c]/15 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#f1ece2] backdrop-blur-md transition hover:bg-[#c9a45c] hover:text-[#050505]"
                >
                  Inspect Scarface 3D <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Campaign Stills */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAMPAIGN_FRAMES.map((frame) => (
            <Link
              key={frame.title}
              href={`/products/${frame.slug}`}
              className="group relative overflow-hidden border border-[#f1ece2]/10 bg-[#0b0a09] transition hover:border-[#c9a45c]/50"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={frame.src}
                  alt={frame.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#c9a45c]">
                  {frame.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#f1ece2]/80">
                  {frame.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
