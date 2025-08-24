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
      <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-[0_4px_6px_rgba(190,107,34,0.5)] hover:shadow-xl transition-all duration-300 hover:scale-105 w-96 h-96 cursor-pointer group">
        <div className="bg-white p-4 h-2/3 flex items-center justify-center">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={product.name || `Image of ${product.name}`}
            width={384}
            height={256}
            className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6 text-center h-1/3 flex flex-col justify-center">
          <h3 className="text-[#EAB308] text-xl font-bold font-['Poppins'] mb-2 leading-tight group-hover:text-[#F59E0B] transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-[#D2863C] text-sm font-medium font-['Montserrat'] leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>
    </Link>
  );
}