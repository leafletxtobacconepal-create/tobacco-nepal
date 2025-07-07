
import FeaturedProducts from '../../components/FeaturedProducts';
import GallerySection from '../../components/GallerySection';
import GetInTouch from '../../components/GetInTouch';
import GlobalReach from '../../components/GlobalReach';
import HeroSection from '../../components/HeroSection';
import OurStory from '../../components/OurStory';
import Footer from '../../components/Footer';
export default function Home() {
  return (
    <div className="min-h-screen bg-[#121212] overflow-hidden">
      <main className="w-full h-full">
        <HeroSection />
        <FeaturedProducts />
        <OurStory />
        <GlobalReach />
        <GallerySection />
        <GetInTouch />
      </main>
      <Footer/>
    </div>
  );
}

