import Link from "next/link";
import Image from "next/image";
import { PERFUMES } from "@/data/perfumes";

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#040404] px-[6vw] py-16 text-white">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center border border-[#d91e36]/50 bg-[#090808] p-1">
                <Image
                  src="/media/logo-rbw.png"
                  alt="ALPHADOR"
                  width={44}
                  height={44}
                  className="h-full w-auto object-contain"
                />
              </span>
              <div>
                <span className="block font-serif text-xl font-semibold tracking-[0.34em]">
                  ALPHADOR
                </span>
                <span className="text-[9px] uppercase tracking-[0.34em] text-[#d91e36]">
                  One Spray. Total Obsession.
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9f9a9a]">
              High-concentration Extraits de Parfum forged in obsidian glass, crimson fire, and untamed authority.
            </p>
            <div className="mt-6 inline-flex items-center gap-3 border border-[#d91e36]/50 bg-[#d91e36]/10 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white">
              Pre-Book Code: <span className="font-semibold text-[#d91e36]">DANGEROUS50</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#d91e36]">
              The 10 Extraits
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/75">
              {PERFUMES.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="transition hover:text-[#d91e36]"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#d91e36]">
              Official Maison
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="https://www.alphador.in/collections/alpha-collection"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#d91e36]"
                >
                  Alpha Collection (100 ml)
                </a>
              </li>
              <li>
                <a
                  href="https://www.alphador.in/collections/exclusive-collection"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#d91e36]"
                >
                  Exclusive Collection (100 ml)
                </a>
              </li>
              <li>
                <a
                  href="https://www.alphador.in/collections/signature-collection"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#d91e36]"
                >
                  Signature Collection (50 ml)
                </a>
              </li>
              <li>
                <a
                  href="https://www.alphador.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#d91e36]"
                >
                  Alphador.in Boutique
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9f9a9a] sm:flex-row sm:items-center">
          <p>© 2026 ALPHADOR Perfumes. Extrait de Parfum Atelier.</p>
          <p className="uppercase tracking-[0.22em] text-white/70">Too Addictive To Be Legal</p>
        </div>
      </div>
    </footer>
  );
}
