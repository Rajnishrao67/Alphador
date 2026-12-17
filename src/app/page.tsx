import Navbar from "@/components/Navbar";
import AlphadorExperience from "@/components/AlphadorExperience";
import BagDrawer from "@/components/BagDrawer";
import ScentConciergeModal from "@/components/ScentConciergeModal";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#050505] text-[#f1ece2]">
      <Navbar />
      <AlphadorExperience />
      <Footer />
      <BagDrawer />
      <ScentConciergeModal />
    </main>
  );
}
