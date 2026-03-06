import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import SearchBar from "@/components/landing/SearchBar";
import Categories from "@/components/landing/Categories";
import FeaturedGigs from "@/components/landing/FeaturedGigs";
import HowItWorks from "@/components/landing/HowItWorks";
import PromoBanner from "@/components/landing/PromoBanner";
import TopSellers from "@/components/landing/TopSellers";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SearchBar />
        <Categories />
        <FeaturedGigs />
        <HowItWorks />
        <PromoBanner />
        <TopSellers />
      </main>
      <Footer />
    </>
  );
}
