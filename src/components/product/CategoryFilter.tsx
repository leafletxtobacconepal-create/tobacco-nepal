'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Category } from '../../../types';

type CategoryFilterProps = {
  categories: Category[];
  selectedCategory: string;
};

export default function CategoryFilter({ categories, selectedCategory }: CategoryFilterProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleCategoryChange = (categoryId: string) => {
    const query = categoryId ? `?category=${categoryId}` : '';
    router.push(`/product${query}`, { scroll: false });
    setIsOpen(false);
  };

  return (
    <div className="mb-8">
      {/* Mobile Dropdown */}
      <div className="md:hidden relative w-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-[#2D2D2D] text-white rounded-lg border border-[#EAB308]/30 focus:outline-none focus:ring-2 focus:ring-[#EAB308]"
        >
          <span>
            {selectedCategory
              ? categories.find(cat => cat._id === selectedCategory)?.categoryName || "Select Category"
              : "All Categories"
            }
          </span>
          <svg
            className={`w-5 h-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-[#2D2D2D] border border-[#EAB308]/30 rounded-lg shadow-lg">
            <div
              className={`px-4 py-3 cursor-pointer ${!selectedCategory ? 'bg-[#EAB308]/20 text-[#EAB308]' : 'text-white hover:bg-[#3D3D3D]'}`}
              onClick={() => handleCategoryChange("")}
            >
              All Categories
            </div>
            {categories.slice(0, 4).map((category) => (
              <div
                key={category._id}
                className={`px-4 py-3 cursor-pointer ${selectedCategory === category._id ? 'bg-[#EAB308]/20 text-[#EAB308]' : 'text-white hover:bg-[#3D3D3D]'}`}
                onClick={() => handleCategoryChange(category._id)}
              >
                {category.categoryName}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Buttons */}
      <div className="hidden md:flex justify-center gap-4 max-w-7xl mx-auto p-2 cursor-pointer">
        <button
          onClick={() => handleCategoryChange("")}
          className={`relative flex items-center justify-center h-20 w-64 px-4 py-2 rounded-lg text-base font-bold transition-all duration-500 ${selectedCategory === "" ? "bg-[#FEF3C7] text-[#F59E0B] shadow-md" : "bg-white text-gray-600 hover:bg-gray-100 shadow-sm hover:shadow-md"
            }`}
        >
          <span className="relative z-10">Categories</span>
          {selectedCategory === "" && (
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#EAB308] rounded-full animate-bounce"></div>
          )}
        </button>

        {categories.slice(0, 4).map((category) => (
          <button
            key={category._id}
            onClick={() => handleCategoryChange(category._id)}
            className={`relative flex items-center justify-center h-20 w-56 px-2 py-2 rounded-lg text-base font-bold transition-all duration-500 ${selectedCategory === category._id ? "bg-[#FEF3C7] text-[#EAB308] shadow-md" : "bg-white text-gray-600 hover:bg-gray-100 shadow-sm hover:shadow-md"
              }`}
          >
            <span className="relative z-10">{category.categoryName}</span>
            {selectedCategory === category._id && (
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#EAB308] rounded-full animate-bounce"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
