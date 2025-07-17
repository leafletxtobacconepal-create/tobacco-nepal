"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Category, ImageItem } from "../../types";

interface CategoryFilterProps {
  categories: Category[];
  images: ImageItem[];
}

export default function CategoryFilter({ categories, images }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [filteredImages, setFilteredImages] = useState<ImageItem[]>(images);

  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredImages(images);
    } else {
      setFilteredImages(images.filter((image) => image.category === activeCategory));
    }
  }, [activeCategory, images]);

  return (
    <>
      {/* Category Buttons */}
      <section className="py-8 px-4 md:px-6 lg:px-8 flex justify-center">
        <div className="flex flex-wrap gap-2 p-1 bg-gray-800 rounded-lg shadow-inner">
          {categories.map((category) => (
            <Button
              key={category._id}
              onClick={() => setActiveCategory(category._id)}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                activeCategory === category._id
                  ? "bg-yellow-500 text-black hover:bg-yellow-600"
                  : "bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white",
              )}
            >
              {category.categoryName}
            </Button>
          ))}
        </div>
      </section>


      {/* Image Grid */}
      <section className="py-8 px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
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
    </>
  );
}