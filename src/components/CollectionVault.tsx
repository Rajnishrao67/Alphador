"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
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
      className="relative z-20 border-t border-[#f1ece2]/10 bg-[#070605] px-[6vw] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.34em] text-[#c9a45c]">
              The Complete Archive · 10 Creations
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl lg:text-6xl">
              The Fragrance Vault
            </h2>
          </div>

          <button
            type="button"
            onClick={openConcierge}
            className="inline-flex w-fit items-center gap-2 border border-[#c9a45c]/50 bg-[#c9a45c]/10 px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-[#e6c67e] transition hover:bg-[#c9a45c] hover:text-[#050505]"
          >
            <Sparkles className="h-3.5 w-3.5" /> Not sure? Launch Scent Finder
          </button>
        </div>

        {/* Filter Controls */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-y border-[#f1ece2]/10 py-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveCollection(col.id)}
                className={`border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition ${
                  activeCollection === col.id
                    ? "border-[#c9a45c] bg-[#c9a45c] text-[#050505] font-medium"
                    : "border-[#f1ece2]/15 text-[#f1ece2]/75 hover:border-[#c9a45c]/60"
                }`}
              >
                {col.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] uppercase tracking-[0.24em] text-[#9b958a]">
              Profile:
            </span>
            {(["all", "men", "women", "unisex"] as const).map((aud) => (
              <button
                key={aud}
                type="button"
                onClick={() => setAudienceFilter(aud)}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition ${
                  audienceFilter === aud
                    ? "border border-[#f1ece2]/40 bg-[#f1ece2]/12 text-[#f1ece2]"
                    : "text-[#9b958a] hover:text-[#f1ece2]"
                }`}
              >
                {aud}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((perfume) => (
            <article
              key={perfume.slug}
              className="group flex flex-col justify-between border border-[#f1ece2]/10 bg-[#0b0a09] transition duration-500 hover:border-[#c9a45c]/50"
            >
              <div>
                <Link
                  href={`/products/${perfume.slug}`}
                  className="relative block aspect-[4/5] w-full overflow-hidden border-b border-[#f1ece2]/10 bg-[#050505]"
                >
                  <Image
                    src={perfume.image}
                    alt={`${perfume.name} Extrait de Parfum`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent" />
                  <span
                    className="absolute left-3.5 top-3.5 border px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] backdrop-blur-md"
                    style={{
                      borderColor: `${perfume.visual.accent}55`,
                      backgroundColor: "rgba(5,5,5,0.65)",
                      color: perfume.visual.accent,
                    }}
                  >
                    {perfume.collection}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 border border-[#f1ece2]/20 bg-[#050505]/75 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#f1ece2]/90 backdrop-blur-md opacity-0 transition group-hover:opacity-100">
                    3D Studio <ArrowUpRight className="h-3 w-3" />
                  </span>
                </Link>

                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <Link href={`/products/${perfume.slug}`}>
                      <h3 className="font-serif text-2xl font-normal text-[#f1ece2] transition group-hover:text-[#c9a45c]">
                        {perfume.name}
                      </h3>
                    </Link>
                    <span className="text-xs text-[#9b958a]">{perfume.volume}</span>
                  </div>

                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#c9a45c]">
                    {perfume.tagline}
                  </p>
                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#9b958a]">
                    {perfume.poeticLine}
                  </p>

                  {/* Olfactory preview pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {[perfume.notes.top[0], perfume.notes.heart[0], perfume.notes.base[0]].map(
                      (note) => (
                        <span
                          key={note}
                          className="border border-[#f1ece2]/10 bg-[#12100e] px-2 py-0.5 text-[10px] text-[#f1ece2]/75"
                        >
                          {note}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-[#f1ece2]/10 px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-xl text-[#f1ece2]">
                      Rs. {perfume.priceFormatted}
                    </p>
                    <p className="text-[10px] text-[#9b958a]">
                      Rs. {Math.round(perfume.price * 0.5).toLocaleString("en-IN")} w/ DANGEROUS50
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/products/${perfume.slug}`}
                      className="border border-[#f1ece2]/20 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[#f1ece2]/80 transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                    >
                      Inspect
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToBag(perfume.slug)}
                      aria-label={`Add ${perfume.name} to bag`}
                      className="inline-flex items-center gap-1.5 bg-[#c9a45c] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#050505] transition hover:bg-[#e6c67e]"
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
