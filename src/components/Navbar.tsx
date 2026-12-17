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
        className="fixed inset-x-0 top-0 z-40 flex h-8 w-full cursor-pointer items-center justify-center gap-2 bg-[#c9a45c] px-4 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#070503] transition hover:bg-[#d8b46c]"
        title="Click to copy code DANGEROUS50"
      >
        <span>PRE-BOOK NOW · FLAT 50% OFF · CODE DANGEROUS50</span>
        <span className="inline-flex items-center gap-1 border border-[#070503]/25 px-1.5 py-0.5 text-[9px] font-semibold">
          {copied ? (
            <>
              <Check className="h-2.5 w-2.5" /> COPIED
            </>
          ) : (
            "COPY"
          )}
        </span>
      </button>

      <header className="fixed inset-x-0 top-8 z-30 border-b border-[#f1ece2]/10 bg-[#050505]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-[4vw] py-3.5">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src="/media/logo.png"
              alt="ALPHADOR Crest"
              width={44}
              height={44}
              className="h-10 w-auto object-contain transition duration-500 group-hover:scale-105"
              priority
            />
            <span className="font-serif text-lg font-semibold tracking-[0.34em] text-[#f1ece2] sm:text-xl">
              ALPHADOR
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.2em] text-[#f1ece2]/75 lg:flex">
            <Link href="/#scarface" className="transition hover:text-[#c9a45c]">
              Alpha
            </Link>
            <Link href="/#vault" className="transition hover:text-[#c9a45c]">
              Exclusive
            </Link>
            <Link href="/#lethal" className="transition hover:text-[#c9a45c]">
              Signature
            </Link>
            <Link href="/#cinema" className="transition hover:text-[#c9a45c]">
              The Film
            </Link>
            <Link href="/#vault" className="transition hover:text-[#c9a45c]">
              The Vault
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openConcierge}
              className="hidden items-center gap-2 border border-[#c9a45c]/45 bg-[#c9a45c]/10 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-[#e6c67e] transition hover:border-[#c9a45c] hover:bg-[#c9a45c] hover:text-[#050505] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Scent Finder
            </button>

            <button
              type="button"
              onClick={openBag}
              className="inline-flex items-center gap-2 border border-[#f1ece2]/20 bg-[#0c0b0a] px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-[#f1ece2] transition hover:border-[#c9a45c] hover:text-[#c9a45c]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c9a45c] px-1 text-[10px] font-semibold text-[#050505]">
                {itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenu((m) => !m)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center border border-[#f1ece2]/20 p-2 text-[#f1ece2] lg:hidden"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu ? (
          <div className="border-t border-[#f1ece2]/10 bg-[#070605]/95 px-[4vw] py-5 lg:hidden">
            <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.22em] text-[#f1ece2]/85">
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
                className="flex items-center gap-2 text-left text-[#c9a45c]"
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
