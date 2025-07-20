import Link from 'next/link';
import Image from 'next/image';
import ProductCard from "../../../components/product/ProductCard";
import AgeVerification from '../../../components/AgeVerification';
import { ImageItem, Product, HeroSection, GlobalReach } from '../../../types';



async function fetchProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/home/featured`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }
      // cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data: { product: Product[] } = await response.json();

    return data.product.map((item) => ({
      _id: String(item._id),
      name: item.name || 'Untitled Product',
      description: item.description || 'No description available',
      images: item.images || [],
      alt: item.name || `Image of ${item.name || 'product'}`,
      flavorProfile: item.flavorProfile || 'Unknown',
      tobaccoContent: item.tobaccoContent || 0,
      packType: item.packType || 'Unknown',
      isFeatured: item.isFeatured || false,
      category: item.category || 'Unknown',
      brand: item.brand || 'Unknown',
      createdAt: item.createdAt || undefined,
    }));
  } catch (error) {
    console.error('Fetch products error:', error);
    return [];
  }
}

async function fetchImages(): Promise<ImageItem[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/image-gallery/home/featured`, {
      headers: {
        accept: 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: { success: boolean; data: ImageItem[] } = await response.json();
    if (data.success) {
      return data.data.slice(0, 3);
    }
    return [];
  } catch (error) {
    console.error('Fetch images error:', error);
    return [];
  }
}

async function fetchStats(): Promise<GlobalReach | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/global/reach/stats`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!data.success || !data.data || data.data.length === 0) {
      return null;
    }

    return data.data[0];
  } catch (error) {
    console.error('Fetch stats error:', error);
    return null;
  }
}

async function fetchHeroSection(): Promise<HeroSection | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/hero/section`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch hero section: ${response.status}`);
    }

    const data = await response.json();
    if (!data.data || typeof data.data !== 'object') {
      return null;
    }

    const hero = data.data;
    return {

      title: hero.title,
      subtitle: hero.subtitle,
      imageUrl: hero.image?.secureUrl || null,
    };
  } catch (error) {
    console.error('Fetch hero section error:', error);
    return null;
  }
}

// Placeholder for OurStory component (assumed static)
function OurStory() {
  return (
    <section className="w-full bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-[#EAB308] text-5xl font-bold font-['Poppins'] leading-tight mb-6">
          Our Story
        </h2>
        <p className="text-[#D2863C] text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto mb-8">
          Discover our journey in crafting premium tobacco products with passion and tradition.
        </p>
        <button className="bg-[#DE8855] text-white text-base font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-700 transition-colors">
          Learn More
        </button>
      </div>
    </section>
  );
}

// Placeholder for GetInTouch component (assumed static)
function GetInTouch() {
  return (
    <section className="w-full bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-[#EAB308] text-5xl font-bold font-['Poppins'] leading-tight mb-6">
          Get In Touch
        </h2>
        <p className="text-[#D2863C] text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto mb-8">
          Contact us to learn more about our products or to become a partner.
        </p>
        <button className="bg-[#DE8855] text-white text-base font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-700 transition-colors">
          Contact Us
        </button>
      </div>
    </section>
  );
}



export default async function HomePage() {
  const [products, images, stats, heroData] = await Promise.all([
    fetchProducts(),
    fetchImages(),
    fetchStats(),
    fetchHeroSection(),
  ]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <AgeVerification />
      {/* Hero Section */}
      <section className="relative w-full bg-stone-950 shadow-md py-32 overflow-hidden">
        {heroData?.imageUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: `url(${heroData.imageUrl})`,
              opacity: 0.2,
              filter: 'blur(2px)',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        )}
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          {heroData ? (
            <>
              <h1 className="text-[#DF954E] text-7xl font-bold font-['Poppins'] leading-tight mb-6">
                {heroData.title}
              </h1>
              <p className="text-[#F7E2A2] text-2xl font-medium font-['Montserrat'] leading-7 mb-12 max-w-3xl mx-auto">
                {heroData.subtitle}
              </p>
            </>
          ) : (
            <div className="text-center py-32 text-red-500">Error: Failed to load hero section</div>
          )}
          <div className="flex justify-center space-x-4 p-4">
            <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
              <Link href="/product">View Products</Link>
            </button>
            <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="w-full bg-black shadow-md py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-[#EAB308] text-5xl font-bold font-['Poppins'] leading-tight mb-6">
            Our Featured Products
          </h2>
          <p className="text-[#D2863C] text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto mb-8">
            Experience rich, smooth tobacco made using time-honored methods and sustainable practices.
          </p>
          <div className="flex justify-end my-4">
            <Link
              href="/product"
              className="text-[#EAB308] text-base font-semibold font-['Poppins'] hover:text-yellow-300"
            >
              View All →
            </Link>
          </div>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-red-500">Error: Failed to fetch products</div>
          )}
          <div className="mt-8">
            <button className="bg-[#DE8855] text-white text-base font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-700 transition-colors">
              View Products
            </button>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <OurStory />

      {/* Global Reach Section */}
      <section className="w-full bg-black shadow-md py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-[#DA8942] text-5xl font-bold font-['Poppins'] leading-tight mb-6">Our Global Reach</h2>
            <p className="text-[#EAB308] text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto">
              We provide comprehensive tobacco export services to distributors and businesses worldwide, ensuring quality products reach global markets.
            </p>
          </div>
          {stats ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.countriesServed}+</div>
                <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Countries Served</div>
              </div>
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.continents}</div>
                <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Continents</div>
              </div>
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.yearsOfExport}+</div>
                <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Years of Export</div>
              </div>
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.globalPartnerships}+</div>
                <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Global Partners</div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-red-500" role="alert">
              Error: Failed to fetch stats
            </div>
          )}
          <div className="text-center">
            <button
              className="bg-[#DE8855] text-white text-base font-semibold font-['Poppins'] px-8 py-4 rounded-lg shadow-lg hover:bg-orange-500 transition-colors"
              aria-label="View our tobacco products"
            >
              View Products
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="w-full bg-black py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-[#BE6B22] text-5xl font-bold mb-6">Gallery</h2>
          <p className="text-[#EAB308] text-xl font-medium mb-8 max-w-3xl mx-auto">
            Discover how we grow, process, and share our tobacco through short videos that highlight our story, people, and passion.
          </p>
          <div className="flex justify-between items-center my-4">
            <div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">Photo Gallery</div>
            <Link href="/photogallery" className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300">
              View All →
            </Link>
          </div>
          {images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((item) => (
                <div key={item._id} className="relative w-full h-64 rounded-lg overflow-hidden">
                  <Image
                    src={item.image.secureUrl}
                    alt={item.caption || 'Gallery image'}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4 opacity-0 hover:opacity-100 transition-opacity">
                    <p className="text-white text-sm font-medium">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="col-span-full text-[#EBCB66] text-lg">No images available.</div>
          )}
          <div className="flex justify-between items-center my-4">
            <div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">Video Gallery</div>
            <Link href="/video-gallery" className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
            <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
            <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
          </div>
        </div>
      </section>

      {/* Get In Touch Section */}
      <GetInTouch />
    </div>
  );
}