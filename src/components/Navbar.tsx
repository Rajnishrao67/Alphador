"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Sparkles, Check, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function Navbar() {
  const { itemCount, openBag, openConcierge } = useStore();
  const [copied, setCopied] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const copyCode = () => {
    navigator.clipboard?.writeText("DANGEROUS50").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <button
        type="button"
        onClick={copyCode}
        className="fixed inset-x-0 top-0 z-40 flex h-8 w-full cursor-pointer items-center justify-center gap-2 bg-[#d91e36] px-4 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#ef243e]"
        title="Click to copy code DANGEROUS50"
      >
        <span>PRE-BOOK NOW · FLAT 50% OFF · CODE DANGEROUS50</span>
        <span className="inline-flex items-center gap-1 border border-white/40 bg-black/25 px-1.5 py-0.5 text-[9px] font-semibold text-white">
          {copied ? (
            <>
              <Check className="h-2.5 w-2.5" /> COPIED
            </>
          ) : (
            "COPY"
          )}
        </span>
      </button>

      <header className="fixed inset-x-0 top-8 z-30 border-b border-white/10 bg-[#050505]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-[4vw] py-3">
          <Link href="/" className="group flex items-center gap-3.5">
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden border border-[#d91e36]/50 bg-[#0a0909] p-1 transition duration-500 group-hover:border-white">
              <Image
                src="/media/logo-rbw.png"
                alt="ALPHADOR Red Black White Crest"
                width={44}
                height={44}
                className="h-full w-auto object-contain transition duration-500 group-hover:scale-105"
                priority
              />
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-[0.36em] text-white sm:text-xl">
                ALPHADOR
              </span>
              <span className="text-[8px] uppercase tracking-[0.38em] text-[#d91e36]">
                Maison De Parfum
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.22em] text-white/75 lg:flex">
            <Link href="/#scarface" className="transition hover:text-[#d91e36]">
              Alpha
            </Link>
            <Link href="/#vault" className="transition hover:text-[#d91e36]">
              Exclusive
            </Link>
            <Link href="/#lethal" className="transition hover:text-[#d91e36]">
              Signature
            </Link>
            <Link href="/#cinema" className="transition hover:text-[#d91e36]">
              The Film
            </Link>
            <Link href="/#vault" className="transition hover:text-[#d91e36]">
              The Vault
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openConcierge}
              className="hidden items-center gap-2 border border-[#d91e36]/60 bg-[#d91e36]/15 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-white transition hover:border-[#d91e36] hover:bg-[#d91e36] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#d91e36] group-hover:text-white" />
              Scent Finder
            </button>

            <button
              type="button"
              onClick={openBag}
              className="inline-flex items-center gap-2 border border-white/25 bg-[#0a0909] px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-white transition hover:border-white hover:bg-white hover:text-[#050505]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d91e36] px-1 text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((m) => !m)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center border border-white/25 p-2 text-white lg:hidden"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu ? (
          <div className="border-t border-white/10 bg-[#050505]/95 px-[4vw] py-5 lg:hidden">
            <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.22em] text-white/85">
              <Link href="/#scarface" onClick={() => setMobileMenu(false)}>
                Alpha Collection
              </Link>
              <Link href="/#lethal" onClick={() => setMobileMenu(false)}>
                Signature Collection
              </Link>
              <Link href="/#cinema" onClick={() => setMobileMenu(false)}>
                Maison Film
              </Link>
              <Link href="/#vault" onClick={() => setMobileMenu(false)}>
                All 10 Extraits
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenu(false);
                  openConcierge();
                }}
                className="flex items-center gap-2 text-left text-[#d91e36]"
              >
                <Sparkles className="h-3.5 w-3.5" /> Launch Scent Finder
              </button>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
