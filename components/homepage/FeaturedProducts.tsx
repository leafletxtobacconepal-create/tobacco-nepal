'use client';

import { useState, useEffect } from 'react';
import ProductCard from '../product/ProductCard';

type Product = {
    _id: string;
    name: string;
    description: string;
    images?: { url: string }[];
    alt?: string;
    flavorProfile: string;
    tobaccoContent: number;
    packType: string;
    isFeatured: boolean;
    category: string;
    brand: string;
    createdAt?: string;
};



export default function FeaturedProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/home/featured`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }

                const data: { product: Product[] } = await response.json();

                const fetchedProducts: Product[] = data.product.map((item) => ({
                    _id: String(item._id),
                    name: item.name || 'Untitled Product',
                    description: item.description || 'No description available',
                    images: item.images || [],
                    alt: item.alt || `Image of ${item.name || 'product'}`,
                    flavorProfile: item.flavorProfile || 'Unknown',
                    tobaccoContent: item.tobaccoContent || 0,
                    packType: item.packType || 'Unknown',
                    isFeatured: item.isFeatured || false,
                    category: item.category || 'Unknown',
                    brand: item.brand || 'Unknown',
                    createdAt: item.createdAt || undefined,
                }));

                setProducts(fetchedProducts);
                setLoading(false);
            } catch (err: unknown) {
                console.error('Fetch error:', err);
                setError(err instanceof Error ? err.message : 'Something went wrong');
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <div className="text-center py-16 text-white">Loading...</div>;
    }

    if (error) {
        return <div className="text-center py-16 text-red-500">Error: {error}</div>;
    }

    return (
        <section className="w-full bg-black shadow-md py-16">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-[#EAB308] text-5xl font-bold font-['Poppins'] leading-tight mb-6">
                    Our Featured Products
                </h2>
                <p className="text-[#D2863C] text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto mb-8">
                    Experience rich, smooth tobacco made using time-honored methods and sustainable practices.
                </p>
                <div className="flex justify-end my-4">
                    <a
                        href="/products"
                        className="text-[#EAB308] text-base font-semibold font-['Poppins'] hover:text-yellow-300"
                    >
                        View All →
                    </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
                <div className="mt-8">
                    <button className="bg-[#DE8855] text-white text-base font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-700 transition-colors">
                        View Products
                    </button>
                </div>
            </div>
        </section>
    );
}