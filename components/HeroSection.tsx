'use client';

import { useState, useEffect } from 'react';

type HeroSectionData = {
  title: string;
  subtitle: string;
  imageUrl?: string | null;
};

export default function HeroSection() {
  const [heroData, setHeroData] = useState<HeroSectionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHeroSection = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/hero/section`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch hero section: ${response.status}`);
        }

        const data = await response.json();
        console.log('API Response:', data);

        if (!data.data || typeof data.data !== 'object') {
          throw new Error('No hero section data available');
        }

        const hero = data.data;

<<<<<<< HEAD

        setHeroData({
          title: selectedHero.title,
          subtitle: selectedHero.subtitle,
          imageUrl: selectedHero.imageUrl,
=======
        setHeroData({
          title: hero.title,
          subtitle: hero.subtitle,
          imageUrl: hero.imageUrl || null,
>>>>>>> testing
        });

        setLoading(false);
      } catch (err: unknown) {
        console.error('Fetch Error:', err);
        if (err instanceof Error) {
          setError(err.message);
        } else {
<<<<<<< HEAD
          setError("Somethng went wrong")
=======
          setError('Something went wrong');
>>>>>>> testing
        }
        setLoading(false);
      }
    };

    fetchHeroSection();
  }, []);

  if (loading) {
    return <div className="text-center py-16 text-white">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-16 text-red-500">Error: {error}</div>;
  }

  return (
    <section
      className="w-full bg-stone-950 shadow-md py-16 relative"
<<<<<<< HEAD
      style={{
        backgroundImage: `url(${heroData!.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
=======
      style={
        heroData?.imageUrl
          ? {
              backgroundImage: `url(${heroData.imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : {}
      }
>>>>>>> testing
    >
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <h1 className="text-[#DF954E] text-5xl font-bold font-['Poppins'] leading-tight mb-6">
          {heroData?.title}
        </h1>
        <p className="text-[#F7E2A2] text-xl font-medium font-['Montserrat'] leading-7 mb-12 max-w-3xl mx-auto">
          {heroData?.subtitle}
        </p>
        <div className="flex justify-center space-x-4 p-4">
          <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
            View Products
          </button>
          <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
            Learn More
          </button>
        </div>
      </div>
      <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
    </section>
  );
}