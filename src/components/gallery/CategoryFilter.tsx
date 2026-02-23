"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Category, ImageItem } from "../../../types";

interface Pagination {
  totalPages: number;
  totalItems: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}

interface CategoryFilterProps {
  categories: Category[];
  images: ImageItem[];
  pagination: Pagination;
}

export default function CategoryFilter({ categories, images, pagination }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [filteredImages, setFilteredImages] = useState<ImageItem[]>(images);
  const { totalPages, currentPage } = pagination;

  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredImages(images);
    } else {
      setFilteredImages(images.filter((image) => image.category === activeCategory));
    }
  }, [activeCategory, images]);

  // Generate pagination page numbers dynamically
  const maxPageButtons = 5;
  const pageRange = Math.floor(maxPageButtons / 2);
  const startPage = Math.max(1, currentPage - pageRange);
  const endPage = Math.min(totalPages, startPage + maxPageButtons - 1);
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  return (
    <>
      {/* Category Buttons */}
      <section className="py-8 px-4 md:px-6 lg:px-8 flex justify-center">
        <div className="flex flex-wrap gap-2 p-1 bg-gray-800 rounded-lg shadow-inner">
          {categories.map((category) => (
            <button
              key={category._id}
              onClick={() => setActiveCategory(category._id)}
              className={
                activeCategory === category._id
                  ? "px-4 py-2 rounded-md text-sm font-medium transition-colors bg-yellow-500 text-black hover:bg-yellow-600 cursor-pointer"
                  : "px-4 py-2 rounded-md text-sm font-medium transition-colors bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white cursor-pointer"
              }
            >
              {category.categoryName}
            </button>
          ))}
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-8 px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1600px] mx-auto">
          {filteredImages.length > 0 ? (
            filteredImages.map((item) => (
              <div
                key={item._id}
                className="relative group overflow-hidden rounded-lg shadow-lg border border-gray-700 transition-transform transform hover:scale-105"
              >
                <Image
                  src={item.image.secureUrl || "/placeholder.svg"}
                  alt={item.caption || "Gallery image"}
                  width={600}
                  height={400}
                  className="w-full h-60 object-cover transition-opacity group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-medium">{item.caption}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 text-lg">
              No images found for this category.
            </div>
          )}
        </div>
      </section>

      {/* Pagination */}
      {totalPages > 0 && (
        <section className="py-8 px-4 md:px-6 lg:px-8">
          <div className="flex justify-center items-center gap-3 mt-12">
            <Link
              href={`?page=${currentPage - 1}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 cursor-pointer ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-disabled={currentPage === 1}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>

            {pageNumbers.map((page) => (
              <Link
                key={page}
                href={`?page=${page}`}
                className={`w-12 h-12 flex items-center justify-center rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 cursor-pointer ${currentPage === page
                  ? "bg-[#EAB308] text-black shadow-lg shadow-[#EAB308]/50"
                  : "bg-[#2D2D2D] text-white hover:bg-[#3D3D3D] shadow-md"}`}
                aria-label={`Page ${page}`}
              >
                {page}
              </Link>
            ))}

            <Link
              href={`?page=${currentPage + 1}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 cursor-pointer ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-disabled={currentPage === totalPages}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}