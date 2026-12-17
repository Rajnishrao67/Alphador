"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, Sparkles, Gift, ShieldCheck, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function BagDrawer() {
  const {
    isBagOpen,
    closeBag,
    detailedItems,
    subtotal,
    promoApplied,
    discountAmount,
    total,
    giftWrap,
    togglePromo,
    toggleGiftWrap,
    updateQty,
    removeFromBag,
    clearBag,
  } = useStore();

  const [reserved, setReserved] = useState(false);

  if (!isBagOpen) return null;

  const formatINR = (num: number) => `Rs. ${num.toLocaleString("en-IN")}`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={closeBag} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#070606] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#d91e36]">Maison Atelier</p>
            <h2 className="mt-1 font-serif text-2xl font-normal">Your Selection</h2>
          </div>
          <button
            type="button"
            onClick={closeBag}
            aria-label="Close bag"
            className="border border-white/20 p-2 text-white/75 transition hover:border-[#d91e36] hover:text-[#d91e36]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {reserved ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#d91e36] bg-[#d91e36]/15 text-[#d91e36]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d91e36]">Pre-Book Confirmed</p>
              <h3 className="mt-2 font-serif text-3xl">Your Allocation Is Reserved</h3>
              <p className="mt-3 max-w-xs text-sm text-[#9f9a9a]">
                {promoApplied ? "Code DANGEROUS50 (50% Off) applied. " : ""}
                Complete final dispatch directly on Alphador&apos;s official boutique or continue exploring our Maison.
              </p>
              <div className="mt-7 flex w-full flex-col gap-3">
                <a
                  href="https://www.alphador.in/collections"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#d91e36] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-[#050505]"
                >
                  Continue to Alphador.in <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setReserved(false);
                    closeBag();
                  }}
                  className="border border-white/25 px-6 py-3 text-xs uppercase tracking-[0.2em] text-white/85 transition hover:border-[#d91e36]"
                >
                  Return to Experience
                </button>
              </div>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Sparkles className="mb-4 h-8 w-8 text-[#d91e36]" />
              <h3 className="font-serif text-2xl">Your Velvet Bag Is Empty</h3>
              <p className="mt-2 max-w-xs text-sm text-[#9f9a9a]">
                Explore our Extrait de Parfum chapters or visit The Vault to curate your signature obsession.
              </p>
              <Link
                href="/#vault"
                onClick={closeBag}
                className="mt-6 border border-[#d91e36] px-7 py-3 text-[11px] uppercase tracking-[0.24em] text-white transition hover:bg-[#d91e36]"
              >
                Explore All 10 Extraits
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {detailedItems.map(({ perfume, quantity }) => (
                <div
                  key={perfume.slug}
                  className="flex gap-4 border border-white/10 bg-[#0d0c0c] p-3.5"
                >
                  <Link
                    href={`/products/${perfume.slug}`}
                    onClick={closeBag}
                    className="relative flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-[#050505] p-1.5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={perfume.cutoutImage}
                      alt={perfume.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#d91e36]">
                          {perfume.collection}
                        </p>
                        <Link
                          href={`/products/${perfume.slug}`}
                          onClick={closeBag}
                          className="font-serif text-lg text-white hover:text-[#d91e36]"
                        >
                          {perfume.name}
                        </Link>
                        <p className="text-xs text-[#9f9a9a]">
                          {perfume.volume} · {perfume.concentration}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromBag(perfume.slug)}
                        aria-label={`Remove ${perfume.name}`}
                        className="text-[#9f9a9a] transition hover:text-[#d91e36]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-white/20">
                        <button
                          type="button"
                          onClick={() => updateQty(perfume.slug, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-white/75 hover:text-[#d91e36]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(perfume.slug, quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-white/75 hover:text-[#d91e36]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-serif text-base text-white">
                        {formatINR(perfume.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="space-y-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={togglePromo}
                  className="flex w-full items-center justify-between border border-[#d91e36]/40 bg-[#d91e36]/10 px-4 py-3 text-left transition hover:border-[#d91e36]"
                >
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white">
                      Code DANGEROUS50
                    </p>
                    <p className="text-xs text-[#9f9a9a]">Flat 50% Pre-Book Privilege</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] ${
                      promoApplied
                        ? "bg-[#d91e36] text-white font-semibold"
                        : "border border-white/25 text-white/60"
                    }`}
                  >
                    {promoApplied ? "Applied" : "Apply"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleGiftWrap}
                  className="flex w-full items-center justify-between border border-white/10 bg-[#0d0c0c] px-4 py-3 text-left transition hover:border-white/25"
                >
                  <div className="flex items-center gap-2.5">
                    <Gift className="h-4 w-4 text-[#d91e36]" />
                    <div>
                      <p className="text-xs text-white">Obsidian Velvet Coffret</p>
                      <p className="text-[11px] text-[#9f9a9a]">Complimentary Maison presentation</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#d91e36]">
                    {giftWrap ? "Included" : "Add"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {detailedItems.length > 0 && !reserved ? (
          <div className="border-t border-white/10 bg-[#050505] px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#9f9a9a]">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {promoApplied ? (
                <div className="flex justify-between text-[#d91e36]">
                  <span>Pre-Book Privilege (50%)</span>
                  <span>− {formatINR(discountAmount)}</span>
                </div>
              ) : null}
              <div className="flex justify-between border-t border-white/10 pt-3 font-serif text-xl text-white">
                <span>Estimated Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setReserved(true);
                clearBag();
              }}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-[#d91e36] px-6 py-4 text-xs font-medium uppercase tracking-[0.24em] text-white transition hover:bg-white hover:text-[#050505]"
            >
              Reserve Pre-Book Allocation <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
