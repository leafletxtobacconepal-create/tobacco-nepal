import HeroSection from "../../components/homepage/HeroSection";
import OurStory from "../../components/homepage/OurStory";
import GlobalReach from "../../components/homepage/GlobalReach";
import GallerySection from "../../components/homepage/GallerySection";
import GetInTouch from "../../components/homepage/GetInTouch";
import FeaturedProducts from "../../components/homepage/FeaturedProducts";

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
