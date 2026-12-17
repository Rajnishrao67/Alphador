"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Sparkles, Check, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function Navbar() {
  const { itemCount, openBag, openConcierge } = useStore();
  const [copied, setCopied] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        className="fixed inset-x-0 top-0 z-40 flex h-8 w-full cursor-pointer items-center justify-center gap-2 bg-[#d91e36]/90 px-3 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md transition hover:bg-[#ef243e] sm:text-[11px] sm:tracking-[0.18em]"
        title="Click to copy code DANGEROUS50"
      >
        <span className="truncate">PRE-BOOK · FLAT 50% OFF · CODE DANGEROUS50</span>
        <span className="inline-flex shrink-0 items-center gap-1 border border-white/40 bg-black/25 px-1.5 py-0.5 text-[9px] font-semibold text-white">
          {copied ? (
            <>
              <Check className="h-2.5 w-2.5" /> COPIED
            </>
          ) : (
            "COPY"
          )}
        </span>
      </button>

      <header
        className={`fixed inset-x-0 top-8 z-30 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/15 bg-[#050505]/60 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
            : "border-b border-transparent bg-gradient-to-b from-black/45 via-black/15 to-transparent backdrop-blur-[2px]"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2.5 sm:px-[4vw] sm:py-3">
          <Link href="/" className="group flex items-center gap-2.5 sm:gap-3.5">
            <span className="glass-pill relative flex h-9 w-9 items-center justify-center overflow-hidden p-1 transition duration-500 group-hover:border-[#d91e36] sm:h-11 sm:w-11">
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
              <span className="font-serif text-base font-semibold tracking-[0.28em] text-white sm:text-xl sm:tracking-[0.36em]">
                ALPHADOR
              </span>
              <span className="hidden text-[8px] uppercase tracking-[0.38em] text-[#d91e36] xs:block sm:block">
                Maison De Parfum
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.22em] text-white/80 lg:flex">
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

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openConcierge}
              className="glass-pill hidden items-center gap-2 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-white transition hover:border-[#d91e36] hover:bg-[#d91e36] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#d91e36]" />
              Scent Finder
            </button>

            <button
              type="button"
              onClick={openBag}
              className="glass-pill inline-flex items-center gap-2 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-[#050505] sm:px-3.5 sm:text-[11px] sm:tracking-[0.2em]"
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
              className="glass-pill inline-flex h-9 w-9 items-center justify-center text-white lg:hidden"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Frosted Mobile Menu Drawer */}
        {mobileMenu ? (
          <div className="border-t border-white/15 bg-[#050505]/85 px-5 py-6 backdrop-blur-2xl lg:hidden">
            <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.24em] text-white/90">
              <Link
                href="/#scarface"
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <span>Alpha Collection</span>
                <span className="text-[10px] text-[#d91e36]">100 ml</span>
              </Link>
              <Link
                href="/#lethal"
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <span>Signature Collection</span>
                <span className="text-[10px] text-[#d91e36]">50 ml</span>
              </Link>
              <Link
                href="/#cinema"
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <span>Maison Film</span>
                <span className="text-[10px] text-white/50">1080p</span>
              </Link>
              <Link
                href="/#vault"
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-between border-b border-white/10 pb-3"
              >
                <span>The Vault</span>
                <span className="text-[10px] text-white/50">10 Extraits</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenu(false);
                  openConcierge();
                }}
                className="mt-1 flex items-center justify-center gap-2 bg-[#d91e36] py-3 text-center text-[11px] font-medium text-white"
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
