import Link from "next/link";
import Image from "next/image";
import { PERFUMES } from "@/data/perfumes";

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-[#f1ece2]/10 bg-[#040404] px-[6vw] py-16 text-[#f1ece2]">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/media/logo.png"
                alt="ALPHADOR"
                width={44}
                height={44}
                className="h-10 w-auto object-contain"
              />
              <span className="font-serif text-xl font-semibold tracking-[0.34em]">
                ALPHADOR
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9b958a]">
              One Spray. Total Obsession. High-concentration Extraits de Parfum crafted for those who command rooms without raising their voice.
            </p>
            <div className="mt-6 inline-flex items-center gap-3 border border-[#c9a45c]/30 bg-[#c9a45c]/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[#c9a45c]">
              Pre-Book Code: <span className="font-semibold text-[#f1ece2]">DANGEROUS50</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a45c]">
              The 10 Extraits
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#f1ece2]/75">
              {PERFUMES.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="transition hover:text-[#c9a45c]"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a45c]">
              Official Maison
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#f1ece2]/75">
              <li>
                <a
                  href="https://www.alphador.in/collections/alpha-collection"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#c9a45c]"
                >
                  Alpha Collection (100 ml)
                </a>
              </li>
              <li>
                <a
                  href="https://www.alphador.in/collections/exclusive-collection"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#c9a45c]"
                >
                  Exclusive Collection (100 ml)
                </a>
              </li>
              <li>
                <a
                  href="https://www.alphador.in/collections/signature-collection"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#c9a45c]"
                >
                  Signature Collection (50 ml)
                </a>
              </li>
              <li>
                <a
                  href="https://www.alphador.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[#c9a45c]"
                >
                  Alphador.in Boutique
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#f1ece2]/10 pt-8 text-xs text-[#9b958a] sm:flex-row sm:items-center">
          <p>© 2026 ALPHADOR Perfumes. Extrait de Parfum Atelier.</p>
          <p className="uppercase tracking-[0.22em]">Too Addictive To Be Legal</p>
        </div>
      </div>
    </footer>
  );
}
