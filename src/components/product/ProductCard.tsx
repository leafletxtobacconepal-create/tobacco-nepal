import Image from "next/image";
import Link from "next/link";
import type { Product } from "../../../types";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl =
    typeof product.images?.[0]?.url === "string" && product.images[0].url.trim() !== ""
      ? product.images[0].url
      : "/images/image.png";

  return (
    <Link href={`/product/${product._id}`}>
      <div
        className="
          bg-[#1A1A1A] rounded-2xl overflow-hidden 
          border border-transparent hover:border-[#EAB308]/40
          shadow-[0_4px_6px_rgba(0,0,0,0.4)]
          hover:shadow-[0_8px_16px_rgba(234,179,8,0.15)]
          transition-all duration-400 ease-out
          w-full max-w-sm h-96 cursor-pointer flex flex-col mx-auto
        "
      >
        {/* Image Section */}
        <div className="h-2/3 bg-[#111] flex items-center justify-center overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.name || `Image of ${product.name}`}
            width={384}
            height={256}
            className="
              w-full h-full object-contain 
              transition-transform duration-500 ease-out
              group-hover:scale-105
            "
          />
        </div>

        {/* Content Section */}
        <div className="p-4 text-center h-1/3 flex flex-col justify-center">
          <h3
            className="
              text-[#EAB308] text-lg font-bold font-['Poppins'] mb-1 leading-tight
              transition-colors duration-300 group-hover:text-[#FACC15]
              line-clamp-1
            "
          >
            {product.name}
          </h3>
          <p
            className="
              text-[#D2863C]  font-medium font-['Montserrat']
              leading-relaxed line-clamp-2 text-justify
            "
          >
            {product.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
