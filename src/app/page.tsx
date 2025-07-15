import HeroSection from "../../components/homepage/HeroSection";
import OurStory from "../../components/homepage/OurStory";
import GlobalReach from "../../components/homepage/GlobalReach";
import GallerySection from "../../components/homepage/GallerySection";
import GetInTouch from "../../components/homepage/GetInTouch";
import FeaturedProducts from "../../components/homepage/FeaturedProducts";
import AgeVerification from "../../components/AgeVerification"


export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <AgeVerification />
      <HeroSection />
      <FeaturedProducts />
      <OurStory />
      <GlobalReach />
      <GallerySection />
      <GetInTouch />
    </div>
  );
}