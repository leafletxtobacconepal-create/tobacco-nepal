
"use client";
import { useState } from "react";
import Image from "next/image";
import { Product } from "../../../types";

type ProductMultipleImageProps = {
  product: Product;
};

export default function ProductMultipleImage({ product }: ProductMultipleImageProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const images = product.images?.slice(0, 5) || [];

  const handleThumbnailClick = (index: number) => {
    setSelectedImageIndex(index);
  };

  return (
    <div className="relative w-full max-w-md mx-auto lg:max-w-lg">
      {/* Main Image */}
      <div className="relative bg-white rounded-2xl p-6 shadow-2xl mb-6 overflow-hidden transition-all duration-300 aspect-[4/3]">
        {images.length > 0 ? (
          <Image
            src={images[selectedImageIndex].url || "/images/placeholder.png"}
            alt={`Main image ${selectedImageIndex + 1} of ${product.name}`}
            fill
            className="object-cover rounded-lg transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 500px"
          />
        ) : (
          <Image
            src="/images/placeholder.png"
            alt={product.name}
            fill
            className="object-cover rounded-lg"
            sizes="(max-width: 768px) 100vw, 500px"
          />
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 0 && (
        <div className="grid grid-cols-5 gap-4">
          {images.map((image, index) => (
            <div
              key={image._id}
              className={`relative cursor-pointer rounded-lg overflow-hidden border-2 aspect-square ${
                index === selectedImageIndex
                  ? "border-[#EAB308] shadow-lg"
                  : "border-transparent hover:border-[#D2863C]"
              } transition-all duration-300`}
              onClick={() => handleThumbnailClick(index)}
            >
              <Image
                src={image.url || "/images/placeholder.png"}
                alt={`Thumbnail ${index + 1} of ${product.name}`}
                fill
                className="object-cover"
                sizes="100px"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}