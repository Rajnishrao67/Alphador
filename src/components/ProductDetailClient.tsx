"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, ExternalLink, Sparkles, Clock, Wind, Flame, Box, Camera } from "lucide-react";
import { PERFUMES, type Perfume } from "@/data/perfumes";
import { useStore } from "@/context/StoreContext";
import ProductInspector3D from "./three/ProductInspector3D";

export default function ProductDetailClient({ perfume }: { perfume: Perfume }) {
  const { addToBag } = useStore();
  const [viewMode, setViewMode] = useState<"3d" | "photo" | "campaign">("3d");
  const [qty, setQty] = useState(1);

  const related = PERFUMES.filter(
    (p) => p.slug !== perfume.slug && (p.collectionId === perfume.collectionId || p.featuredChapter)
  ).slice(0, 4);

  const halfPrice = Math.round(perfume.price * 0.5).toLocaleString("en-IN");

  return (
    <div className="min-h-screen bg-[#050505] pt-28 text-[#f1ece2]">
      <div className="mx-auto max-w-[1380px] px-[5vw] py-10">
        {/* Top Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#vault"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#9b958a] transition hover:text-[#c9a45c]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to The Maison
          </Link>
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#c9a45c]">
            {perfume.collection} · {perfume.volume}
          </span>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive 3D / Photography Stage */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`inline-flex items-center gap-1.5 border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition ${
                  viewMode === "3d"
                    ? "border-[#c9a45c] bg-[#c9a45c] text-[#050505] font-medium"
                    : "border-[#f1ece2]/15 text-[#f1ece2]/75 hover:border-[#c9a45c]"
                }`}
              >
                <Box className="h-3.5 w-3.5" /> Interactive 3D Flacon
              </button>
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={`inline-flex items-center gap-1.5 border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition ${
                  viewMode === "photo"
                    ? "border-[#c9a45c] bg-[#c9a45c] text-[#050505] font-medium"
                    : "border-[#f1ece2]/15 text-[#f1ece2]/75 hover:border-[#c9a45c]"
                }`}
              >
                <Camera className="h-3.5 w-3.5" /> Official Bottle Shot
              </button>
              {perfume.campaignImage || perfume.slug === "scarface" ? (
                <button
                  type="button"
                  onClick={() => setViewMode("campaign")}
                  className={`inline-flex items-center gap-1.5 border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition ${
                    viewMode === "campaign"
                      ? "border-[#c9a45c] bg-[#c9a45c] text-[#050505] font-medium"
                      : "border-[#f1ece2]/15 text-[#f1ece2]/75 hover:border-[#c9a45c]"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />{" "}
                  {perfume.slug === "scarface" ? "Lion Film & Fire" : "Campaign Editorial"}
                </button>
              ) : null}
            </div>

            {viewMode === "3d" ? (
              <ProductInspector3D perfume={perfume} />
            ) : viewMode === "photo" ? (
              <div className="relative h-[480px] w-full overflow-hidden border border-[#f1ece2]/10 bg-[#080706] sm:h-[580px] lg:h-[650px]">
                <Image
                  src={perfume.image}
                  alt={perfume.name}
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
            ) : (
              <div className="relative h-[480px] w-full overflow-hidden border border-[#f1ece2]/10 bg-[#080706] sm:h-[580px] lg:h-[650px]">
                {perfume.slug === "scarface" ? (
                  <video
                    src="/media/editorial/alphador-film.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="h-full w-full object-cover"
                  />
                ) : perfume.campaignImage ? (
                  <Image
                    src={perfume.campaignImage}
                    alt={`${perfume.name} campaign`}
                    fill
                    className="object-cover"
                  />
                ) : null}
              </div>
            )}
          </div>

          {/* Right: Olfactory Profile & Acquisition */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p
                className="text-[11px] uppercase tracking-[0.32em]"
                style={{ color: perfume.visual.accent }}
              >
                {perfume.concentration} · {perfume.subtitle}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-normal tracking-wide sm:text-5xl">
                {perfume.name}
              </h1>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#c9a45c]">
                {perfume.tagline}
              </p>
              <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#f1ece2]/85">
                &ldquo;{perfume.poeticLine}&rdquo;
              </p>

              {/* Price & Pre-book Banner */}
              <div className="mt-6 border-y border-[#f1ece2]/10 py-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-3xl text-[#f1ece2]">
                    Rs. {perfume.priceFormatted}
                  </span>
                  <span className="border border-[#c9a45c]/40 bg-[#c9a45c]/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#e6c67e]">
                    Pre-Book Rs. {halfPrice} · Code DANGEROUS50
                  </span>
                </div>

                {/* Purchase controls */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center border border-[#f1ece2]/20 bg-[#0b0a09]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="px-3.5 py-3 text-sm text-[#f1ece2]/75 hover:text-[#c9a45c]"
                    >
                      −
                    </button>
                    <span className="px-3 text-xs">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="px-3.5 py-3 text-sm text-[#f1ece2]/75 hover:text-[#c9a45c]"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToBag(perfume.slug, qty)}
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#c9a45c] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#050505] transition hover:bg-[#e6c67e]"
                  >
                    <ShoppingBag className="h-4 w-4" /> Add to Velvet Bag
                  </button>

                  <a
                    href={perfume.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-[#f1ece2]/20 px-4 py-3.5 text-[10px] uppercase tracking-[0.2em] text-[#f1ece2]/80 transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                    title="View on Alphador.in"
                  >
                    Official <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Telemetry Specs */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-b border-[#f1ece2]/10 pb-6">
                <div className="border border-[#f1ece2]/10 bg-[#0b0a09] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9b958a]">
                    <Clock className="h-3 w-3 text-[#c9a45c]" /> Longevity
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#f1ece2]">
                    {perfume.longevityHours}
                  </p>
                </div>
                <div className="border border-[#f1ece2]/10 bg-[#0b0a09] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9b958a]">
                    <Wind className="h-3 w-3 text-[#c9a45c]" /> Sillage
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#f1ece2]">
                    {perfume.sillage.split("·")[0].trim()}
                  </p>
                </div>
                <div className="border border-[#f1ece2]/10 bg-[#0b0a09] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9b958a]">
                    <Flame className="h-3 w-3 text-[#c9a45c]" /> Intensity
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#f1ece2]">
                    {perfume.intensity}/10 Extrait
                  </p>
                </div>
              </div>

              {/* Olfactory Note Pyramid */}
              <div className="mt-6 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#c9a45c]">
                  Olfactory Architecture
                </p>

                <div className="space-y-3 border border-[#f1ece2]/10 bg-[#0a0908] p-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#9b958a]">
                      Top Notes · Opening Spark
                    </p>
                    <p className="mt-1 text-sm text-[#f1ece2]">{perfume.notes.top.join(" · ")}</p>
                  </div>
                  <div className="border-t border-[#f1ece2]/10 pt-3">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#9b958a]">
                      Heart Notes · The Soul
                    </p>
                    <p className="mt-1 text-sm text-[#f1ece2]">{perfume.notes.heart.join(" · ")}</p>
                  </div>
                  <div className="border-t border-[#f1ece2]/10 pt-3">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#9b958a]">
                      Base Notes · Final Gravitas
                    </p>
                    <p className="mt-1 text-sm text-[#f1ece2]">{perfume.notes.base.join(" · ")}</p>
                  </div>
                </div>
              </div>

              {/* Story & Wearer */}
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#9b958a]">
                <div>
                  <h2 className="text-[10px] uppercase tracking-[0.26em] text-[#f1ece2]">
                    The Story
                  </h2>
                  <p className="mt-1.5">{perfume.story}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#f1ece2]">
                      The Wearer
                    </h3>
                    <p className="mt-1 text-xs">{perfume.wearer}</p>
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.24em] text-[#f1ece2]">
                      Ideal For
                    </h3>
                    <p className="mt-1 text-xs">{perfume.idealFor}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Extraits */}
        <section className="mt-24 border-t border-[#f1ece2]/10 pt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a45c]">
                Continue Exploring
              </p>
              <h2 className="mt-1 font-serif text-3xl">Companion Creations</h2>
            </div>
            <Link
              href="/#vault"
              className="text-xs uppercase tracking-[0.22em] text-[#9b958a] hover:text-[#c9a45c]"
            >
              View All 10 →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group border border-[#f1ece2]/10 bg-[#0b0a09] p-4 transition hover:border-[#c9a45c]/50"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#f1ece2]/10">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p
                  className="mt-3 text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: item.visual.accent }}
                >
                  {item.collection}
                </p>
                <div className="mt-1 flex items-baseline justify-between">
                  <h3 className="font-serif text-xl">{item.name}</h3>
                  <span className="text-xs text-[#9b958a]">Rs. {item.priceFormatted}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
