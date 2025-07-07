
'use client';

import { useState } from 'react';
import ProductCard from '../../components/ProductCard';

const products = [
  {
    imageSrc: '/classic-paan-picks.jpg',
    alt: 'Classic Paan Picks',
    title: 'Classic Paan Picks',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
  },
  {
    imageSrc: '/masala-moments.jpg',
    alt: 'Masala Moments',
    title: 'Masala Moments',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
  },
  {
    imageSrc: '/paan-perfection.jpg',
    alt: 'Paan Perfection',
    title: 'Paan Perfection',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
  },
  {
    imageSrc: '/timeless-blends.jpg',
    alt: 'Timeless Blends',
    title: 'Timeless Blends',
    description: 'Hand-rolled, aged to perfection, aromatic and rich-bodied flavor profile.',
  },

];

export default function ProductPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || product.title.includes(category.split(' ')[0]);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white p-6">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#F4A261]">Our Premium Products</h1>
        <p className="text-[#BE6B22] mt-2">Discover our extensive selection of high-quality tobacco products, each expertly made with the finest ingredients from Nepal's rich soil.</p>
      </header>

      <div className="flex justify-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search Products"
          className="p-2 rounded bg-[#2A2A2A] text-white border-none focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="p-2 rounded bg-[#2A2A2A] text-white border-none focus:outline-none"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">Sort by Latest</option>
          <option value="Plain Pan Masala">Plain Pan Masala</option>
          <option value="Gutkha">Gutkha</option>
          <option value="Processed Supari">Processed Supari</option>
          <option value="Chewing Tobacco">Chewing Tobacco</option>
        </select>
      </div>

      <div className="flex justify-center gap-4 mb-6">
        <button
          className="px-4 py-2 rounded bg-[#F4A261] text-[#1A1A1A] font-semibold"
          onClick={() => setCategory('Plain Pan Masala')}
        >
          Plain Pan Masala
        </button>
        <button
          className="px-4 py-2 rounded bg-[#2A2A2A] text-white"
          onClick={() => setCategory('Gutkha')}
        >
          Gutkha
        </button>
        <button
          className="px-4 py-2 rounded bg-[#2A2A2A] text-white"
          onClick={() => setCategory('Processed Supari')}
        >
          Processed Supari
        </button>
        <button
          className="px-4 py-2 rounded bg-[#2A2A2A] text-white"
          onClick={() => setCategory('Chewing Tobacco')}
        >
          Chewing Tobacco
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}