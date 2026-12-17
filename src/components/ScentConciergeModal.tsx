"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { X, Sparkles, ArrowRight, ShoppingBag } from "lucide-react";
import { PERFUMES } from "@/data/perfumes";
import { useStore } from "@/context/StoreContext";

const MOODS = [
  { id: "power", label: "Sovereign Power", desc: "Executive presence, oud, smoked spice & leather" },
  { id: "seductive", label: "Dark Seduction", desc: "Velvet vanilla, dark chocolate, rose & amber" },
  { id: "gourmand", label: "Forbidden Gourmand", desc: "Golden rum, crème brûlée, cherry & tonka" },
  { id: "electric", label: "Electric Charisma", desc: "Vibrant citrus gravity, passionfruit & crisp woods" },
  { id: "fresh", label: "Tailored Horizon", desc: "Calabrian bergamot, sea spray, sage & white musk" },
  { id: "noir", label: "Midnight Stealth", desc: "Saffron, dark plum, incense & Damascus edge" },
];

export default function ScentConciergeModal() {
  const { isConciergeOpen, closeConcierge, addToBag } = useStore();
  const [selectedMood, setSelectedMood] = useState<string>("power");
  const [tierFilter, setTierFilter] = useState<"all" | "alpha" | "exclusive" | "signature">("all");

  const recommendations = useMemo(() => {
    const matches = PERFUMES.filter((p) => {
      const moodOk = p.moods.includes(selectedMood);
      const tierOk = tierFilter === "all" || p.collectionId === tierFilter;
      return moodOk && tierOk;
    });
    if (matches.length > 0) return matches.slice(0, 3);
    return PERFUMES.filter((p) => p.moods.includes(selectedMood)).slice(0, 3);
  }, [selectedMood, tierFilter]);

  if (!isConciergeOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="fixed inset-0" onClick={closeConcierge} aria-hidden="true" />
      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#d91e36]/40 bg-[#070606] p-6 text-white shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={closeConcierge}
          aria-label="Close scent concierge"
          className="absolute right-5 top-5 border border-white/20 p-2 text-white/75 transition hover:border-[#d91e36] hover:text-[#d91e36]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#d91e36]">
          <Sparkles className="h-3.5 w-3.5" /> Olfactory Concierge
        </div>
        <h2 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
          Discover Your Obsession
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[#9f9a9a]">
          Select the atmosphere you wish to command. Our atelier pairs your mood with the highest-concentration Extrait de Parfum.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMood(m.id)}
              className={`border p-4 text-left transition ${
                selectedMood === m.id
                  ? "border-[#d91e36] bg-[#d91e36]/15"
                  : "border-white/12 bg-[#0d0c0c] hover:border-white/35"
              }`}
            >
              <p className="font-serif text-lg text-white">{m.label}</p>
              <p className="mt-1 text-xs text-[#9f9a9a]">{m.desc}</p>
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[10px] uppercase tracking-[0.25em] text-[#9f9a9a]">
            Collection Tier:
          </span>
          {(["all", "alpha", "exclusive", "signature"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition ${
                tierFilter === tier
                  ? "border-[#d91e36] bg-[#d91e36] text-white font-medium"
                  : "border-white/15 text-white/75 hover:border-[#d91e36]"
              }`}
            >
              {tier === "all" ? "Any Collection" : `${tier}`}
            </button>
          ))}
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#d91e36]">
            Curated Pairings
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {recommendations.map((p) => (
              <div
                key={p.slug}
                className="flex flex-col justify-between border border-white/12 bg-[#0c0b0b] p-4"
              >
                <div>
                  <div className="relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden border border-white/10 bg-[#050505] p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.cutoutImage}
                      alt={p.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#d91e36]">
                    {p.collection}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl">{p.name}</h3>
                  <p className="mt-0.5 text-xs italic text-[#9f9a9a]">{p.tagline}</p>
                  <p className="mt-3 text-xs text-white/80">
                    <span className="text-[#d91e36]">Notes:</span>{" "}
                    {[...p.notes.top.slice(0, 2), ...p.notes.base.slice(0, 2)].join(" · ")}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-serif text-lg">Rs. {p.priceFormatted}</span>
                    <span className="text-[11px] text-[#9f9a9a]">{p.volume}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={closeConcierge}
                      className="inline-flex flex-1 items-center justify-center gap-1 border border-white/25 py-2 text-[10px] uppercase tracking-[0.18em] transition hover:border-[#d91e36] hover:text-[#d91e36]"
                    >
                      3D Studio <ArrowRight className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        closeConcierge();
                        addToBag(p.slug);
                      }}
                      className="inline-flex items-center justify-center gap-1 bg-[#d91e36] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-[#050505]"
                    >
                      <ShoppingBag className="h-3 w-3" /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
