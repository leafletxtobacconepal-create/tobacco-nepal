'use client';

import Link from "next/link";
import useSWR from "swr"; // Fixed: named import with braces

import { Category, Product } from "@/app/types"; // Adjust path if needed
import SearchForm from "./SearchForm"; // Adjust relative paths
import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";

function SkeletonCard() {
  return (
    <div className="transform transition-all duration-300 w-full h-96 bg-gray-800 rounded-xl animate-pulse">
      <div className="w-full h-48 bg-gray-700 rounded-t-xl"></div>
      <div className="p-4 space-y-3">
        <div className="h-6 bg-gray-700 rounded w-full"></div>
        <div className="h-4 bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-700 rounded w-1/2"></div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="relative max-w-[1600px] mx-auto px-6 pb-20">
      {/* Search and Sort Form Skeleton */}
      <div className="mb-8 animate-pulse">
        <div className="h-12 bg-gray-700 rounded-lg mb-4"></div>
        <div className="h-10 bg-gray-700 rounded-lg w-1/2"></div>
      </div>

      {/* Filter Indicators Skeleton */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="h-8 bg-gray-700 rounded-full w-32 animate-pulse"></div>
        <div className="h-8 bg-gray-700 rounded-full w-40 animate-pulse"></div>
      </div>

      {/* Products Count Skeleton */}
      <div className="text-center mb-8">
        <div className="h-6 bg-gray-700 rounded w-80 mx-auto animate-pulse"></div>
      </div>

      {/* Category Filter Skeleton */}
      <div className="mb-8 animate-pulse">
        <div className="h-12 bg-gray-700 rounded-lg w-64 mx-auto"></div>
      </div>

      {/* Products Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-16">
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>

      {/* Pagination Skeleton */}
      <div className="flex justify-center items-center gap-3">
        <div className="w-16 h-16 bg-gray-700 rounded-xl animate-pulse"></div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="w-12 h-12 bg-gray-700 rounded-xl animate-pulse"></div>
        ))}
        <div className="w-16 h-16 bg-gray-700 rounded-xl animate-pulse"></div>
      </div>
    </div>
  );
}

const fetcher = async (url: string) => {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const error = new Error(`Failed to fetch: ${res.statusText}`);
    throw error;
  }
  return res.json();
};

export default function ProductContentClient({
  categories,
  selectedCategory,
  searchTerm,
  sortOption,
  currentPage,
}: {
  categories: Category[];
  selectedCategory: string;
  searchTerm: string;
  sortOption: string;
  currentPage: number;
}) {
  // SWR key: serializes params for unique caching
  const params = new URLSearchParams();
  params.append("page", currentPage.toString());
  params.append("sortOrder", sortOption);
  if (searchTerm.trim()) params.append("name", searchTerm.trim());
  if (selectedCategory) params.append("categoryId", selectedCategory);
  const productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product/category/filter?${params.toString()}`;

  console.log("Fetching products with URL:", productUrl);

  const { data: productData, error, isLoading } = useSWR(productUrl, fetcher, {
    revalidateOnFocus: false,
    revalidateIfStale: true,
    dedupingInterval: 60000,
  });

  if (productData) {
    console.log("Products fetched from backend:", productData);
  }

  let products: Product[] = [];
  let totalPages = 1;
  let totalProducts = 0;
  let clientError: string | null = null;

  if (error) {
    console.error("SWR Error:", error);
    clientError = error instanceof Error ? error.message : "Something went wrong";
    products = [];
    totalPages = 1;
    totalProducts = 0;
  } else if (productData) {
    products = Array.isArray(productData.data) ? productData.data : [];
    const paginationInfo = productData.pagination || {};
    totalPages = paginationInfo.totalPages || 1;
    totalProducts = paginationInfo.totalItems || products.length;
  }

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (clientError && products.length === 0 && categories.length === 0) {
    return (
      <div className="w-full bg-black min-h-screen flex items-center justify-center">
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
          <p className="text-red-300 mb-4">{clientError}</p>
          <Link
            href="/product"
            className="px-4 py-2 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors cursor-pointer"
          >
            Retry
          </Link>
        </div>
      </div>
    );
  }

  const getHrefWithout = (keyToRemove: string) => {
    const params = new URLSearchParams();
    if (keyToRemove !== "search" && searchTerm) params.set("search", searchTerm);
    if (keyToRemove !== "category" && selectedCategory) params.set("category", selectedCategory);
    if (keyToRemove !== "sort" && sortOption !== "latest") params.set("sort", sortOption);
    const query = params.toString();
    return `/product${query ? "?" + query : ""}`;
  };

  return (
    <div className="relative max-w-[1600px] mx-auto px-6 pb-20">
      {/* Search and Sort Form */}
      <SearchForm initialSearch={searchTerm} initialSort={sortOption} />

      {/* Filter Indicators */}
      {(searchTerm || selectedCategory || sortOption !== "latest") && (
        <div className="flex flex-wrap gap-3 mb-8">
          {searchTerm && (
            <div className="flex items-center gap-2 bg-[#EAB308]/20 text-[#EAB308] px-4 py-2 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-sm font-medium">Search: {searchTerm}</span>
              <Link scroll={false} href={getHrefWithout("search")} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Link>
            </div>
          )}
          {selectedCategory && (
            <div className="flex items-center gap-2 bg-[#D2863C]/20 text-[#D2863C] px-4 py-2 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span className="text-sm font-medium">
                Category: {categories.find((cat) => cat._id === selectedCategory)?.categoryName || "Unknown"}
              </span>
              <Link scroll={false} href={getHrefWithout("category")} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Link>
            </div>
          )}
          {sortOption !== "latest" && (
            <div className="flex items-center gap-2 bg-[#BE6B22]/20 text-[#BE6B22] px-4 py-2 rounded-full">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
              </svg>
              <span className="text-sm font-medium">
                Sort: {sortOption === "oldest" ? "Oldest First" : "Latest First"}
              </span>
              <Link href={getHrefWithout("sort")} className="hover:text-[#F59E0B] transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Products Count */}
      <div className="text-center mb-8">
        <p className="text-[#D2863C] text-lg font-medium">
          Showing <span className="text-[#EAB308] font-bold">{products.length}</span> of{" "}
          <span className="text-[#EAB308] font-bold">{totalProducts}</span> products
          {searchTerm && ` for "${searchTerm}"`}
          {selectedCategory && ` in "${categories.find((cat) => cat._id === selectedCategory)?.categoryName || "Unknown"}"`}
        </p>
      </div>

      {/* Category Filter */}
      {!searchTerm && <CategoryFilter categories={categories} selectedCategory={selectedCategory} />}

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-16">
          {products.map((product, index) => (
            <div
              key={product._id}
              className="transform transition-all duration-300 w-full h-96"
              style={{ animationDelay: `${index * 100}ms` }}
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
          <h3 className="text-2xl font-bold text-[#EAB308] mb-4">
            {searchTerm
              ? `No Products Found for "${searchTerm}"`
              : selectedCategory
                ? `No Products Found in "${categories.find((cat) => cat._id === selectedCategory)?.categoryName || "Unknown"}"`
                : "No Products Found"}
          </h3>
          <p className="text-[#D2863C] text-lg mb-6">
            {searchTerm
              ? "Try adjusting your search term or browse by category"
              : "Try adjusting your search or filter criteria"}
          </p>
          {(searchTerm || selectedCategory) && (
            <Link
              href="/product"
              className="px-6 py-3 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors font-medium cursor-pointer"
            >
              Clear Search & Browse All
            </Link>
          )}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3">
          <Link
            href={`/product?${new URLSearchParams({
              ...(searchTerm && { search: searchTerm }),
              ...(selectedCategory && { category: selectedCategory }),
              ...(sortOption !== "latest" && { sort: sortOption }),
              page: (currentPage - 1).toString(),
            }).toString()}`}
            className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 cursor-pointer ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
              }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>

          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }

            return (
              <Link
                key={pageNum}
                scroll={false}
                href={`/product?${new URLSearchParams({
                  ...(searchTerm && { search: searchTerm }),
                  ...(selectedCategory && { category: selectedCategory }),
                  ...(sortOption !== "latest" && { sort: sortOption }),
                  page: pageNum.toString(),
                }).toString()}`}
                className={`w-12 h-12 flex items-center justify-center rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 cursor-pointer ${currentPage === pageNum
                  ? "bg-[#EAB308] text-black shadow-lg shadow-[#EAB308]/50 glow-effect"
                  : "bg-[#2D2D2D] text-white hover:bg-[#3D3D3D] shadow-md"
                  }`}
              >
                {pageNum}
              </Link>
            );
          })}

          <Link
            href={`/product?${new URLSearchParams({
              ...(searchTerm && { search: searchTerm }),
              ...(selectedCategory && { category: selectedCategory }),
              ...(sortOption !== "latest" && { sort: sortOption }),
              page: (currentPage + 1).toString(),
            }).toString()}`}
            className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 cursor-pointer ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
              }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}