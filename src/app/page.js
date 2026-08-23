import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import ShopAll from "@/components/home/ShopAll";
import SignatureScents from "@/components/home/SignatureScents";
import Bundles from "@/components/home/Bundles";
import ShopFavorite from "@/components/home/ShopFavorite";
import CustomerReviews from "@/components/home/CustomerReviews";
import FounderVision from "@/components/home/FounderVision";
import JoinFamily from "@/components/home/JoinFamily";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <main id="home">
      <Navbar />
      <Hero />
      <ShopAll />
      <SignatureScents />
      <Bundles />
      <ShopFavorite />
      <CustomerReviews />
      <FounderVision />
      <JoinFamily />
      <Footer />
    </main>
  );
}
