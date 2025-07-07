import HeroSection from "../../components/HeroSection";
import FeaturedProducts from "../../components/FeaturedProducts";
import OurStory from "../../components/OurStory";
import GlobalReach from "../../components/GlobalReach";
import GallerySection from "../../components/GallerySection";
import GetInTouch from "../../components/GetInTouch";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      <HeroSection />
      <FeaturedProducts />
      <OurStory />
      <GlobalReach />
      <GallerySection />
      <GetInTouch />
    </div>
  );
}
