import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PERFUMES, getPerfumeBySlug } from "@/data/perfumes";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BagDrawer from "@/components/BagDrawer";
import ScentConciergeModal from "@/components/ScentConciergeModal";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PERFUMES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const perfume = getPerfumeBySlug(slug);
  if (!perfume) {
    return { title: "ALPHADOR | Fragrance Not Found" };
  }
  return {
    title: `${perfume.name} | ALPHADOR ${perfume.collection}`,
    description: `${perfume.tagline} — ${perfume.poeticLine}`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const perfume = getPerfumeBySlug(slug);

  if (!perfume) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-[#050505] text-[#f1ece2]">
      <Navbar />
      <ProductDetailClient perfume={perfume} />
      <Footer />
      <BagDrawer />
      <ScentConciergeModal />
    </main>
  );
}
