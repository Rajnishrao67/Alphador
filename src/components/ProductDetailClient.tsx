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
    <div className="min-h-screen bg-[#050505] pt-28 text-white">
      <div className="mx-auto max-w-[1380px] px-[5vw] py-10">
        {/* Top Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#vault"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#9f9a9a] transition hover:text-[#d91e36]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to The Maison
          </Link>
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#d91e36]">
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
                    ? "border-[#d91e36] bg-[#d91e36] text-white font-medium"
                    : "border-white/20 text-white/75 hover:border-[#d91e36]"
                }`}
              >
                <Box className="h-3.5 w-3.5" /> 3D Bottle Studio
              </button>
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={`inline-flex items-center gap-1.5 border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition ${
                  viewMode === "photo"
                    ? "border-[#d91e36] bg-[#d91e36] text-white font-medium"
                    : "border-white/20 text-white/75 hover:border-[#d91e36]"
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
                      ? "border-[#d91e36] bg-[#d91e36] text-white font-medium"
                      : "border-white/20 text-white/75 hover:border-[#d91e36]"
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
              <div className="relative h-[480px] w-full overflow-hidden border border-white/15 bg-[#080707] sm:h-[580px] lg:h-[650px]">
                <Image
                  src={perfume.image}
                  alt={perfume.name}
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
            ) : (
              <div className="relative h-[480px] w-full overflow-hidden border border-white/15 bg-[#080707] sm:h-[580px] lg:h-[650px]">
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
              <p className="text-[11px] uppercase tracking-[0.32em] text-[#d91e36]">
                {perfume.concentration} · {perfume.subtitle}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-normal tracking-wide text-white sm:text-5xl">
                {perfume.name}
              </h1>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/75">
                {perfume.tagline}
              </p>
              <p className="mt-4 font-serif text-lg italic leading-relaxed text-white/90">
                &ldquo;{perfume.poeticLine}&rdquo;
              </p>

              {/* Price & Pre-book Banner */}
              <div className="mt-6 border-y border-white/10 py-5">
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="font-serif text-3xl text-white">
                    Rs. {perfume.priceFormatted}
                  </span>
                  <span className="border border-[#d91e36]/50 bg-[#d91e36]/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white">
                    Pre-Book Rs. {halfPrice} · Code DANGEROUS50
                  </span>
                </div>

                {/* Purchase controls */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center border border-white/25 bg-[#0b0a0a]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="px-3.5 py-3 text-sm text-white/75 hover:text-[#d91e36]"
                    >
                      −
                    </button>
                    <span className="px-3 text-xs">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="px-3.5 py-3 text-sm text-white/75 hover:text-[#d91e36]"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToBag(perfume.slug, qty)}
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#d91e36] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-[#050505]"
                  >
                    <ShoppingBag className="h-4 w-4" /> Add to Velvet Bag
                  </button>

                  <a
                    href={perfume.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-white/25 px-4 py-3.5 text-[10px] uppercase tracking-[0.2em] text-white/85 transition hover:border-[#d91e36] hover:text-[#d91e36]"
                    title="View on Alphador.in"
                  >
                    Official <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Telemetry Specs */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-b border-white/10 pb-6">
                <div className="border border-white/10 bg-[#0b0a0a] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9f9a9a]">
                    <Clock className="h-3 w-3 text-[#d91e36]" /> Longevity
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-white">
                    {perfume.longevityHours}
                  </p>
                </div>
                <div className="border border-white/10 bg-[#0b0a0a] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9f9a9a]">
                    <Wind className="h-3 w-3 text-[#d91e36]" /> Sillage
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-white">
                    {perfume.sillage.split("·")[0].trim()}
                  </p>
                </div>
                <div className="border border-white/10 bg-[#0b0a0a] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9f9a9a]">
                    <Flame className="h-3 w-3 text-[#d91e36]" /> Intensity
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-white">
                    {perfume.intensity}/10 Extrait
                  </p>
                </div>
              </div>

              {/* Olfactory Note Pyramid */}
              <div className="mt-6 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#d91e36]">
                  Olfactory Architecture
                </p>

                <div className="space-y-3 border border-white/10 bg-[#0a0909] p-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#9f9a9a]">
                      Top Notes · Opening Spark
                    </p>
                    <p className="mt-1 text-sm text-white">{perfume.notes.top.join(" · ")}</p>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#9f9a9a]">
                      Heart Notes · The Soul
                    </p>
                    <p className="mt-1 text-sm text-white">{perfume.notes.heart.join(" · ")}</p>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#9f9a9a]">
                      Base Notes · Final Gravitas
                    </p>
                    <p className="mt-1 text-sm text-white">{perfume.notes.base.join(" · ")}</p>
                  </div>
                </div>
              </div>

              {/* Story & Wearer */}
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#9f9a9a]">
                <div>
                  <h2 className="text-[10px] uppercase tracking-[0.26em] text-white">
                    The Story
                  </h2>
                  <p className="mt-1.5">{perfume.story}</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.24em] text-white">
                      The Wearer
                    </h3>
                    <p className="mt-1 text-xs">{perfume.wearer}</p>
                  </div>
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.24em] text-white">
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
        <section className="mt-24 border-t border-white/10 pt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d91e36]">
                Continue Exploring
              </p>
              <h2 className="mt-1 font-serif text-3xl text-white">Companion Creations</h2>
            </div>
            <Link
              href="/#vault"
              className="text-xs uppercase tracking-[0.22em] text-[#9f9a9a] hover:text-[#d91e36]"
            >
              View All 10 →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group border border-white/10 bg-[#0b0a0a] p-4 transition hover:border-[#d91e36]/60"
              >
                <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden border border-white/10 bg-[#050505] p-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.cutoutImage}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-[#d91e36]">
                  {item.collection}
                </p>
                <div className="mt-1 flex items-baseline justify-between">
                  <h3 className="font-serif text-xl text-white">{item.name}</h3>
                  <span className="text-xs text-[#9f9a9a]">Rs. {item.priceFormatted}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
