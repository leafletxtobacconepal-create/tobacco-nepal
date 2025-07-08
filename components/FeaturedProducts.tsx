'use client';

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

type Product = {
  _id: string;
  name: string;
  description: string;
  imageSrc: string;
<<<<<<< HEAD
  alt: string;
=======
  alt?: string;
>>>>>>> testing
  isFeatured?: boolean;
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

<<<<<<< HEAD
        const data = await response.json();

        const fetchedProducts = data.product.map((item: Product) => ({
          _id: item._id,
          title: item.name,
          description: item.description,
          imageSrc: item.imageSrc || '/images/placeholder.png',
          alt: item.alt || item.name,
=======
        const data: { product: Product[] } = await response.json();

        const fetchedProducts: Product[] = data.product.map((item) => ({
          _id: String(item._id), 
          name: item.name || 'Untitled Product',
          description: item.description || 'No description available',
          imageSrc: item.imageSrc ,
          alt: item.alt || `Image of ${item.name || 'product'}`,
>>>>>>> testing
        }));

        setProducts(fetchedProducts);
        setLoading(false);
      } catch (err: unknown) {
<<<<<<< HEAD
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong")
        }
=======
        console.error('Fetch error:', err);
        setError(err instanceof Error ? err.message : 'Something went wrong');
>>>>>>> testing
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