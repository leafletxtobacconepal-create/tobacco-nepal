import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

import { Category } from "@/app/types";
import ProductContentClient from "@/components/product/ProductContentClient";

type ProductPageProps = {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
    page?: string;
  }>;
};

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
async function ProductContent({
  selectedCategory,
  searchTerm,
  sortOption,
  currentPage,
}: {
  selectedCategory: string;
  searchTerm: string;
  sortOption: string;
  currentPage: number;
}) {
  let categories: Category[] = [];
  let error: string | null = null;

  try {
    const categoryResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "force-cache", // Static data – cache forever
    });

    if (!categoryResponse.ok) throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`);

    const categoryData = await categoryResponse.json();
    categories = Array.isArray(categoryData)
      ? categoryData
      : Array.isArray(categoryData.data)
        ? categoryData.data
        : [];
    categories = categories.filter(
      (cat: unknown): cat is Category =>
        typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat
    );
  } catch (err) {
    error = err instanceof Error ? err.message : "Something went wrong";
    categories = [];
    console.error("Error fetching categories:", error);
  }

  if (error && categories.length === 0) {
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
          <p className="text-red-300 mb-4">{error}</p>
          <Link
            href="/product"
            className="px-4 py-2 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors"
          >
            Retry
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <ProductContentClient
        categories={categories}
        selectedCategory={selectedCategory}
        searchTerm={searchTerm}
        sortOption={sortOption}
        currentPage={currentPage}
      />
    </Suspense>
  );
}
export default async function ProductPage({ searchParams }: ProductPageProps) {
  const resolvedSearchParams = await searchParams;

  const selectedCategory = resolvedSearchParams.category || "";
  const searchTerm = resolvedSearchParams.search || "";
  const sortOption = resolvedSearchParams.sort || "latest";
  let currentPage = parseInt(resolvedSearchParams.page || "1", 10);
  if (isNaN(currentPage) || currentPage < 1) currentPage = 1;

  return (
    <section className="w-full bg-black min-h-screen relative overflow-hidden">
      <div className="relative text-center py-20 px-6">
        <Image
          src="/images/product.jpg"
          alt="Premium products background"
          fill
          className="object-cover opacity-[0.2] blur-sm "
          priority
        />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-block mb-6">
            <h1 className="text-6xl md:text-7xl font-bold font-['Poppins'] leading-tight text-[#DF954E]  animate-pulse">
              Our Premium Products
            </h1>
            <div className="h-1 bg-gradient-to-r from-transparent via-[#EAB308] to-transparent mt-4"></div>
          </div>
          <p className="text-xl font-medium font-['Montserrat'] leading-8 max-w-4xl mx-auto text-[#F7E2A2] mb-8">
            Discover our extensive selection of high-quality tobacco products, each expertly crafted with the finest
            ingredients from Nepals rich soil.
          </p>
        </div>
      </div>

      <ProductContent
        selectedCategory={selectedCategory}
        searchTerm={searchTerm}
        sortOption={sortOption}
        currentPage={currentPage}
      />
    </section>
  );
}