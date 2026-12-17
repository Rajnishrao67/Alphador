"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="fixed inset-0" onClick={closeConcierge} aria-hidden="true" />
      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#c9a45c]/30 bg-[#080706] p-6 shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={closeConcierge}
          aria-label="Close scent concierge"
          className="absolute right-5 top-5 border border-[#f1ece2]/15 p-2 text-[#f1ece2]/70 transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#c9a45c]">
          <Sparkles className="h-3.5 w-3.5" /> Olfactory Concierge
        </div>
        <h2 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
          Discover Your Obsession
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[#9b958a]">
          Select the atmosphere you wish to command. Our atelier pairs your mood with the highest-concentration Extrait de Parfum.
        </p>

        {/* Mood Grid */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMood(m.id)}
              className={`border p-4 text-left transition ${
                selectedMood === m.id
                  ? "border-[#c9a45c] bg-[#c9a45c]/12"
                  : "border-[#f1ece2]/12 bg-[#0d0c0a] hover:border-[#f1ece2]/30"
              }`}
            >
              <p className="font-serif text-lg text-[#f1ece2]">{m.label}</p>
              <p className="mt-1 text-xs text-[#9b958a]">{m.desc}</p>
            </button>
          ))}
        </div>

        {/* Tier filter */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[10px] uppercase tracking-[0.25em] text-[#9b958a]">
            Collection Tier:
          </span>
          {(["all", "alpha", "exclusive", "signature"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`border px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition ${
                tierFilter === tier
                  ? "border-[#c9a45c] bg-[#c9a45c] text-[#050505] font-medium"
                  : "border-[#f1ece2]/15 text-[#f1ece2]/70 hover:border-[#c9a45c]/50"
              }`}
            >
              {tier === "all" ? "Any Collection" : `${tier}`}
            </button>
          ))}
        </div>

        {/* Recommendations */}
        <div className="mt-8 border-t border-[#f1ece2]/10 pt-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#c9a45c]">
            Curated Pairings
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {recommendations.map((p) => (
              <div
                key={p.slug}
                className="flex flex-col justify-between border border-[#f1ece2]/12 bg-[#0c0b09] p-4"
              >
                <div>
                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden border border-[#f1ece2]/10">
                    <Image src={p.image} alt={p.name} fill className="object-cover" />
                  </div>
                  <p
                    className="text-[10px] uppercase tracking-[0.22em]"
                    style={{ color: p.visual.accent }}
                  >
                    {p.collection}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl">{p.name}</h3>
                  <p className="mt-0.5 text-xs italic text-[#9b958a]">{p.tagline}</p>
                  <p className="mt-3 text-xs text-[#f1ece2]/80">
                    <span className="text-[#c9a45c]">Notes:</span>{" "}
                    {[...p.notes.top.slice(0, 2), ...p.notes.base.slice(0, 2)].join(" · ")}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-serif text-lg">Rs. {p.priceFormatted}</span>
                    <span className="text-[11px] text-[#9b958a]">{p.volume}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={closeConcierge}
                      className="inline-flex flex-1 items-center justify-center gap-1 border border-[#f1ece2]/20 py-2 text-[10px] uppercase tracking-[0.18em] transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
                    >
                      3D Studio <ArrowRight className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        closeConcierge();
                        addToBag(p.slug);
                      }}
                      className="inline-flex items-center justify-center gap-1 bg-[#c9a45c] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#050505] transition hover:bg-[#e6c67e]"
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
