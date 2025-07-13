import Image from "next/image"

const brands = [
  {
    id: 1,
    name: "Featured Brand",
    description: "Premium tobacco collection showcase",
    image: "/placeholder.svg?height=400&width=400",
    gridClass: "col-span-2 row-span-2",
    isEmpty: true,
  },
  {
    id: 2,
    name: "Brand Showcase",
    description: "Premium selection",
    image: "/placeholder.svg?height=200&width=200",
    gridClass: "col-span-1 row-span-1",
    isEmpty: true,
  },
  {
    id: 3,
    name: "Product Line",
    description: "Quality assurance",
    image: "/images/rr.png",
    gridClass: "col-span-1 row-span-1",
    isEmpty: true,
  },
  {
    id: 4,
    name: "RMP Gutkha",
    description: "Formulation by India - Premium quality tobacco blend",
    image: "/images/kkk.png",
    gridClass: "col-span-1 row-span-1",
    category: "Gutkha",
  },
  {
    id: 5,
    name: "More Dangerous",
    description: "It Is More Dangerous Than You - Health warning product",
    image: "/images/ooo.png",
    gridClass: "col-span-1 row-span-1",
    category: "Warning",
  },
  {
    id: 6,
    name: "Pan Parag Gutkha",
    description: "Export Supreme - Dhoom Rang Macha De traditional blend",
    image: "/images/pp.png",
    gridClass: "col-span-1 row-span-2",
    category: "Pan Masala",
    featured: true,
  },
  {
    id: 7,
    name: "Tambul Sada Supari",
    description: "Plain Cutting Arecanuts - No Tobacco premium supari",
    image: "/images/ooo.png",
    gridClass: "col-span-1 row-span-2",
    category: "Supari",
    featured: true,
  },
  {
    id: 8,
    name: "S.S Paraga",
    description: "Traditional premium blend with authentic taste",
    image: "/images/surti.png",
    gridClass: "col-span-1 row-span-1",
    category: "Pan Masala",
  },
  {
    id: 11,
    name: "Parag",
    description: "Classic blue pack traditional blend",
    image: "/images/param.png",
    gridClass: "col-span-1 row-span-1",
    category: "Pan Masala",
  },
  {
    id: 12,
    name: "Shikar",
    description: "Premium tobacco blend for connoisseurs",
    image: "/images/pan.png",
    gridClass: "col-span-1 row-span-1",
    category: "Tobacco",
  },
  {
    id: 13,
    name: "Pan Bahar Vira",
    description: "The Heritage Pan Masala - Traditional taste",
    image: "/images/gutka.png",
    gridClass: "col-span-1 row-span-1",
    category: "Pan Masala",
  },
]

export default function BrandsGrid() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-4 gap-4 auto-rows-[140px] mb-16">
          {brands.map((brand, index) => (
            <div
              key={brand.id}
              className={`group relative overflow-hidden rounded-xl transition-all duration-500 hover:scale-[1.02] hover:z-10 ${
                brand.isEmpty
                  ? "bg-gray-200 border-2 border-gray-300"
                  : brand.featured
                    ? "bg-gradient-to-br from-[#EAB308]/20 via-[#F59E0B]/10 to-[#D2863C]/20 border-2 border-[#EAB308]/30"
                    : "bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-600/50"
              } ${brand.gridClass}`}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {brand.isEmpty ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-2 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-[#EAB308] rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-[#D2863C] rounded-full blur-xl"></div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full">
                    {/* Brand Image */}
                    <div className="relative w-full h-full">
                      <Image
                        src={brand.image || "/placeholder.svg"}
                        alt={brand.name}
                        fill
                        className="object-cover rounded-lg"
                      />
                    </div>

                    {/* Brand Info */}
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      {brand.category && (
                        <span className="inline-block px-2 py-1 bg-[#EAB308]/20 text-[#EAB308] text-xs rounded-full">
                          {brand.category}
                        </span>
                      )}
                    </div>

                    {/* Featured Badge */}
                    {brand.featured && (
                      <div className="absolute top-2 right-2">
                        <div className="w-3 h-3 bg-[#EAB308] rounded-full animate-pulse"></div>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl">
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-xs text-gray-200 text-center leading-tight">{brand.description}</p>
                      </div>
                    </div>

                    {/* Glow Effect */}
                    <div
                      className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                        brand.featured ? "shadow-2xl shadow-[#EAB308]/20" : "shadow-xl shadow-[#EAB308]/10"
                      }`}
                    ></div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}