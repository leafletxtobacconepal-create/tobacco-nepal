'use client';

import Link from 'next/link';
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

                setHeroData({
                    title: hero.title,
                    subtitle: hero.subtitle,
                    imageUrl: hero.imageUrl || null,
                });

                setLoading(false);
            } catch (err: unknown) {
                console.error('Fetch Error:', err);
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError('Something went wrong');
                }
                setLoading(false);
            }
        };

        fetchHeroSection();
    }, []);

    if (loading) {
        return <div className="text-center py-32 text-white">Loading...</div>;
    }

    if (error) {
        return <div className="text-center py-32 text-red-500">Error: {error}</div>;
    }

    return (
        <section className="relative w-full bg-stone-950 shadow-md py-32 overflow-hidden ">
            {heroData?.imageUrl && (
                <>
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
                </>

            )}

            <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                <h1 className="text-[#DF954E] text-7xl font-bold font-['Poppins'] leading-tight mb-6">
                    {heroData?.title}
                </h1>
                <p className="text-[#F7E2A2] text-2xl font-medium font-['Montserrat'] leading-7 mb-12 max-w-3xl mx-auto">
                    {heroData?.subtitle}
                </p>

                <div className="flex justify-center space-x-4 p-4">
                    <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
                        <Link href="/product">
                            View Products
                        </Link>
                    </button>
                    <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
}
