import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";

export default function Home() {
  return (
    <div dir="rtl" className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Hero />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}
