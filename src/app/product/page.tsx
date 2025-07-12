<<<<<<< Updated upstream
"use client"
import { useState, useEffect } from "react"
import type React from "react"
import Image from "next/image"
import image1 from '../../../public/images/i-1.png';
import image2 from '../../../public/images/i-2.png';
import image4 from '../../../public/images/i-3.png';
import image3 from '../../../public/images/i.png';
import ProductCard from "../../../components/ProductCard"
import { Category, Product } from "../types" 

=======
"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import image1 from "../../../public/images/i-1.png";
import image2 from "../../../public/images/i-2.png";
import image4 from "../../../public/images/i-3.png";
import image3 from "../../../public/images/i.png";
import ProductCard from "../../../components/product/ProductCard";
import { Category, Product } from "../types";
>>>>>>> Stashed changes

const ProductSkeleton = () => (
  <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden animate-pulse">
    <div className="bg-gray-700 h-48"></div>
    <div className="p-6">
      <div className="h-6 bg-gray-700 rounded mb-3"></div>
      <div className="h-4 bg-gray-700 rounded w-3/4"></div>
    </div>
  </div>
)

export default function ProductPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("")
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [sortOption, setSortOption] = useState<string>("name-asc")

  const ITEMS_PER_PAGE = 12

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [categoryResponse, productResponse] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            cache: "no-store",
          }),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            cache: "no-store",
          }),
        ])

        if (!categoryResponse.ok) throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`)
        if (!productResponse.ok) throw new Error(`Failed to fetch products: ${productResponse.statusText}`)

        const [categoryData, productData] = await Promise.all([categoryResponse.json(), productResponse.json()])

        const categoriesArray = Array.isArray(categoryData)
          ? categoryData
          : Array.isArray(categoryData.data)
            ? categoryData.data
            : []

        const validCategories = categoriesArray.filter(
          (cat: unknown): cat is Category =>
            typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat,
        )

        setCategories(validCategories)

        if (!Array.isArray(productData)) throw new Error("Products data is not an array")

        const adjustedProducts = productData.map((p: Product) => ({
          _id: p._id,
          name: p.name,
          description: p.description,
          flavorProfile: p.flavorProfile || "",
          tobaccoContent: p.tobaccoContent || 0,
          packType: p.packType || "",
          stock: p.stock || 0,
          isFeatured: p.isFeatured || false,
          category: p.category || "",
          brand: p.brand || "",
          images: p.images || [],
        }))

        setProducts(adjustedProducts)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong")
        setCategories([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0]._id)
    }
  }, [categories, selectedCategory])

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products

  const searchedProducts = searchTerm
    ? filteredProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : filteredProducts

  const sortedProducts = [...searchedProducts].sort((a, b) => {
    switch (sortOption) {
      case "name-asc":
        return a.name.localeCompare(b.name)
      case "name-desc":
        return b.name.localeCompare(a.name)
      case "category-asc":
        return a.category.localeCompare(b.category)
      case "category-desc":
        return b.category.localeCompare(a.category)
      default:
        return 0
    }
  })

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = sortedProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(e.target.value)
    setCurrentPage(1)
  }

  if (loading) {
    return (
      <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black min-h-screen">
        <div className="text-center py-20 px-6">
          <div className="animate-pulse">
            <div className="h-12 bg-gradient-to-r from-[#EAB308] to-[#F59E0B] rounded-lg mb-6 mx-auto max-w-md"></div>
            <div className="h-6 bg-gradient-to-r from-[#D2863C] to-[#BE6B22] rounded-lg mx-auto max-w-2xl"></div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black min-h-screen flex items-center justify-center">
        <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-2xl backdrop-blur-sm">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
          <h3 className="text-xl font-bold text-red-400 mb-2">Oops! Something went wrong</h3>
          <p className="text-red-300">{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black min-h-screen relative overflow-hidden">
   
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#EAB308] rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-[#D2863C] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-[#BE6B22] rounded-full blur-3xl"></div>
      </div>


      <div className="relative text-center py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="inline-block mb-6">
            <h1 className="text-6xl md:text-7xl font-bold font-['Poppins'] leading-tight bg-gradient-to-r from-[#EAB308] via-[#F59E0B] to-[#EAB308] bg-clip-text text-transparent animate-pulse">
              Our Premium Products
            </h1>
            <div className="h-1 bg-gradient-to-r from-transparent via-[#EAB308] to-transparent mt-4"></div>
          </div>
          <p className="text-xl font-medium font-['Montserrat'] leading-8 max-w-4xl mx-auto bg-gradient-to-r from-[#D2863C] via-[#BE6B22] to-[#D2863C] bg-clip-text text-transparent mb-8">
            Discover our extensive selection of high-quality tobacco products, each expertly crafted with the finest
            ingredients from Nepals rich soil.
          </p>
        
          <div className="w-full h-px bg-white/30 max-w-6xl mx-auto"></div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pb-20">
        {/* Search and Sort Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-8">
          <div className="relative w-full lg:w-[300px] group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg
                className="w-6 h-6 text-gray-400 group-focus-within:text-[#EAB308] transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search Products"
              className="w-full pl-14 pr-6 py-4 bg-white/95 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-transparent focus:border-[#EAB308] focus:outline-none focus:ring-4 focus:ring-[#EAB308]/20 transition-all placeholder-gray-500 text-base shadow-xl hover:shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308]/20 to-[#F59E0B]/20 rounded-2xl -z-10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
          </div>

          <div className="relative w-full lg:w-[300px] group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg
                className="w-6 h-6 text-gray-400 group-focus-within:text-[#EAB308] transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
                />
              </svg>
            </div>
            <select
              value={sortOption}
              onChange={handleSortChange}
              className="w-full pl-14 pr-14 py-4 bg-white/95 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-transparent focus:border-[#EAB308] focus:outline-none focus:ring-4 focus:ring-[#EAB308]/20 transition-all appearance-none cursor-pointer text-base shadow-xl hover:shadow-2xl"
            >
              <option value="name-asc">Sort by Latest</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="category-asc">Category (A-Z)</option>
              <option value="category-desc">Category (Z-A)</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none">
              <svg
                className="w-6 h-6 text-gray-400 group-focus-within:text-[#EAB308] transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308]/20 to-[#F59E0B]/20 rounded-2xl -z-10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="text-center mb-8">
          <p className="text-[#D2863C] text-lg font-medium">
            Showing <span className="text-[#EAB308] font-bold">{paginatedProducts.length}</span> of{" "}
            <span className="text-[#EAB308] font-bold">{sortedProducts.length}</span> products
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((category) => {
        const getCategoryImage = (categoryName: string) => {
  switch (categoryName.toLowerCase()) {
    case "plain pan masala":
      return image1;
    case "gutkhha":
      return image3;
    case "processed supari":
      return image2;
    case "chewing tobacco":
      return image4;
    default:
      return image3;
  }
};


            const isActive = selectedCategory === category._id

            return (
              <button
                key={category._id}
                onClick={() => handleCategoryChange(category._id)}
                className={`relative flex flex-col items-center justify-center px-10 py-4 rounded-3xl text-base font-bold transition-all duration-500 min-w-[220px] group transform hover:scale-105 ${
                  isActive
                    ? "bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#F59E0B] text-[#92400E] shadow-2xl shadow-[#EAB308]/30"
                    : "bg-gradient-to-br from-[#F9FAFB] via-[#F3F4F6] to-[#E5E7EB] text-[#4B5563] hover:from-[#F3F4F6] hover:to-[#D1D5DB] shadow-xl hover:shadow-2xl"
                }`}
              >
                {/* <div
                  className={`absolute inset-0 rounded-3xl ${isActive ? "bg-gradient-to-r from-[#EAB308]/20 to-[#F59E0B]/20" : "bg-gradient-to-r from-gray-200/20 to-gray-300/20"} blur-xl -z-10 group-hover:blur-2xl transition-all`}
                ></div> */}
             <Image
  src={getCategoryImage(category.categoryName)}
  alt={category.categoryName}
  width={48}
  height={48}
  className=""
/>

                <span className="relative z-10">{category.categoryName}</span>
                {isActive && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#EAB308] rounded-full animate-bounce"></div>
                )}
              </button>
            )
          })}
        </div>

        {/* Products Grid */}
        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
            {paginatedProducts.map((product, index) => (
              <div
                key={product._id}
                className="transform transition-all duration-300 hover:scale-105"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg className="w-24 h-24 text-gray-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 6.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <h3 className="text-2xl font-bold text-[#EAB308] mb-4">No Products Found</h3>
            <p className="text-[#D2863C] text-lg">Try adjusting your search or filter criteria</p>
          </div>
        )}

        
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`w-12 h-12 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 ${
                    currentPage === pageNum
                      ? "bg-gradient-to-r from-[#EAB308] to-[#F59E0B] text-black shadow-lg shadow-[#EAB308]/30"
                      : "bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] shadow-lg hover:shadow-xl"
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
