"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingBag, ArrowUpRight, Sparkles } from "lucide-react";
import { COLLECTIONS, PERFUMES, type CollectionId } from "@/data/perfumes";
import { useStore } from "@/context/StoreContext";

export default function CollectionVault() {
  const { addToBag, openConcierge } = useStore();
  const [activeCollection, setActiveCollection] = useState<"all" | CollectionId>("all");
  const [audienceFilter, setAudienceFilter] = useState<"all" | "men" | "women" | "unisex">("all");

  const filtered = useMemo(() => {
    return PERFUMES.filter((p) => {
      const colMatch = activeCollection === "all" || p.collectionId === activeCollection;
      const audMatch = audienceFilter === "all" || p.audience.includes(audienceFilter);
      return colMatch && audMatch;
    });
  }, [activeCollection, audienceFilter]);

  return (
    <section
      id="vault"
      className="relative z-20 border-t border-white/10 bg-[#070606] px-[6vw] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#d91e36]">
              The Complete Archive · 10 Creations
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-white sm:text-5xl lg:text-6xl">
              The Fragrance Vault
            </h2>
          </div>

          <button
            type="button"
            onClick={openConcierge}
            className="inline-flex w-fit items-center gap-2 border border-[#d91e36] bg-[#d91e36]/15 px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-[#d91e36]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#d91e36]" /> Not sure? Launch Scent Finder
          </button>
        </div>

        {/* Filter Controls (horizontally scrollable on mobile) */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-y border-white/10 py-4 sm:mt-10 sm:py-5 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:pb-0">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveCollection(col.id)}
                className={`shrink-0 border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
                  activeCollection === col.id
                    ? "border-[#d91e36] bg-[#d91e36] text-white font-medium"
                    : "glass-pill text-white/80 hover:border-[#d91e36]"
                }`}
              >
                {col.label}
              </button>
            ))}
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            <span className="mr-1 shrink-0 text-[10px] uppercase tracking-[0.24em] text-[#9f9a9a]">
              Profile:
            </span>
            {(["all", "men", "women", "unisex"] as const).map((aud) => (
              <button
                key={aud}
                type="button"
                onClick={() => setAudienceFilter(aud)}
                className={`shrink-0 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition ${
                  audienceFilter === aud
                    ? "border border-white bg-white text-[#050505] font-medium"
                    : "text-[#9f9a9a] hover:text-white"
                }`}
              >
                {aud}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid using Background-Free 3D Bottle Cutouts */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((perfume) => (
            <article
              key={perfume.slug}
              className="glass-panel group flex flex-col justify-between transition duration-500 hover:-translate-y-1 hover:border-[#d91e36]/75"
            >
              <div>
                <Link
                  href={`/products/${perfume.slug}`}
                  className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[#050505] p-8"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 55%, rgba(217,30,54,0.14), #050505 70%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={perfume.cutoutImage}
                    alt={`${perfume.name} Extrait de Parfum bottle`}
                    className="max-h-full max-w-full object-contain transition duration-700 group-hover:scale-105 group-hover:-translate-y-1.5"
                    style={{
                      filter: `drop-shadow(0 22px 38px rgba(0,0,0,0.95)) drop-shadow(0 0 24px ${perfume.visual.accent}33)`,
                    }}
                  />
                  <span className="absolute left-3.5 top-3.5 border border-[#d91e36]/45 bg-[#050505]/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-white backdrop-blur-md">
                    {perfume.collection}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 border border-white/25 bg-[#050505]/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-md opacity-0 transition group-hover:opacity-100">
                    3D Studio <ArrowUpRight className="h-3 w-3 text-[#d91e36]" />
                  </span>
                </Link>

                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <Link href={`/products/${perfume.slug}`}>
                      <h3 className="font-serif text-2xl font-normal text-white transition group-hover:text-[#d91e36]">
                        {perfume.name}
                      </h3>
                    </Link>
                    <span className="text-xs text-[#9f9a9a]">{perfume.volume}</span>
                  </div>

                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#d91e36]">
                    {perfume.tagline}
                  </p>
                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#9f9a9a]">
                    {perfume.poeticLine}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {[perfume.notes.top[0], perfume.notes.heart[0], perfume.notes.base[0]].map(
                      (note) => (
                        <span
                          key={note}
                          className="border border-white/10 bg-[#121010] px-2 py-0.5 text-[10px] text-white/80"
                        >
                          {note}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-xl text-white">
                      Rs. {perfume.priceFormatted}
                    </p>
                    <p className="text-[10px] text-[#9f9a9a]">
                      Rs. {Math.round(perfume.price * 0.5).toLocaleString("en-IN")} w/ DANGEROUS50
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/products/${perfume.slug}`}
                      className="border border-white/25 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white/85 transition hover:border-[#d91e36] hover:text-[#d91e36]"
                    >
                      Inspect
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToBag(perfume.slug)}
                      aria-label={`Add ${perfume.name} to bag`}
                      className="inline-flex items-center gap-1.5 bg-[#d91e36] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-[#050505]"
                    >
                      <ShoppingBag className="h-3 w-3" /> Add
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
