import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import StateCollection from "@/components/home/StateCollection";
import FeaturedCollection from "@/components/home/FeaturedCollections";
// import ApparelExclusive from "@/components/home/ApparelExclusive";
// import ArtisanExclusive from "@/components/home/ArtisanExclusive";
// import JewelleryExclusive from "@/components/home/JewelleryExclusive";
// import TrendingProducts from "@/components/home/TrendingProducts";
// import NewArrivals from "@/components/home/NewArrivals";
// import BestDeals from "@/components/home/BestDeals";
// import OccasionSection from "@/components/home/OccasionSection";
// import TrustSection from "@/components/home/TrustSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <Navbar />
      <CategoriesSection />

      <HeroSection />
      <StateCollection />
<FeaturedCollection  />   

      {/* <ApparelExclusive /> */}
     {/*  <ArtisanExclusive />
      <JewelleryExclusive />

      <TrendingProducts />
      <NewArrivals />
      <BestDeals />

      <OccasionSection />

      <TrustSection /> */}

      <Footer />
    </>
  );
}