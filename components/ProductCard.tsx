import Image from "next/image"

type Product = {
  _id: string
  imageSrc?: string
  alt?: string
  name: string
  description: string
}

export default function ProductCard({ product }: { product: Product }) {
  
  return (
    <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 max-w-sm mx-auto">

      <div className="bg-white p-4 h-48 flex items-center justify-center">
        <Image
          src={product.imageSrc || "/images/image.png"}
          alt={product.alt || `Image of ${product.name}`}
          width={200}
          height={160}
          className="w-full h-full object-contain rounded-lg"
        />
      </div>


      <div className="p-6 text-center">
        <h3 className="text-[#EAB308] text-xl font-bold font-['Poppins'] mb-3 leading-tight">{product.name}</h3>
        <p className="text-[#D2863C] text-sm font-medium font-['Montserrat'] leading-relaxed">{product.description}</p>
      </div>
    </div>
  )
}
