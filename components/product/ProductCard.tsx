import Image from "next/image"
import Link from "next/link"

type ProductCardProps = {
  product: {
    _id: string
    images?: { url: string }[]
    alt?: string
    name: string
    description: string
    flavorProfile: string
    tobaccoContent: number
    packType: string
    isFeatured: boolean
    category: string
    brand: string
    createdAt?: string
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl =
    typeof product.images?.[0]?.url === "string" && product.images[0].url.trim() !== ""
      ? product.images[0].url
      : "/images/image.png"

  return (
    <Link href={`/product/${product._id}`}>
      <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-[0_4px_6px_rgba(190,107,34,0.5)] hover:shadow-xl transition-all duration-300 hover:scale-105 max-w-sm mx-auto cursor-pointer group">
        <div className="bg-white p-4 h-48 flex items-center justify-center">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={product.alt || `Image of ${product.name}`}
            width={200}
            height={160}
            className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-6 text-center">
          <h3 className="text-[#EAB308] text-xl font-bold font-['Poppins'] mb-3 leading-tight group-hover:text-[#F59E0B] transition-colors">
            {product.name}
          </h3>
          <p className="text-[#D2863C] text-sm font-medium font-['Montserrat'] leading-relaxed line-clamp-3">
            {product.description}
          </p>
        </div>
      </div>
    </Link>
  )
}
