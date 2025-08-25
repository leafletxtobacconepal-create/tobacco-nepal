import Link from "next/link";

import { Category, Product } from "@/app/types";
import SearchForm from "../../../components/product/SearchForm";
import ProductCard from "../../../components/product/ProductCard";
import CategoryFilter from "../../../components/product/CategoryFilter";

type ProductPageProps = {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
    page?: string;
  }>;
};

export default async function ProductPage({ searchParams }: ProductPageProps) {
  const resolvedSearchParams = await searchParams;

  const selectedCategory = resolvedSearchParams.category || "";
  const searchTerm = resolvedSearchParams.search || "";
  const sortOption = resolvedSearchParams.sort || "latest";
  let currentPage = parseInt(resolvedSearchParams.page || "1", 10);
  if (isNaN(currentPage) || currentPage < 1) currentPage = 1;

  let categories: Category[] = [];
  let products: Product[] = [];
  let totalPages = 1;
  let totalProducts = 0;
  let error: string | null = null;

  try {
    const categoryResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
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

    const params = new URLSearchParams();
    params.append("page", currentPage.toString());
    if (sortOption !== "latest") params.append("sortOrder", sortOption);
    if (searchTerm.trim()) params.append("name", searchTerm.trim());
    if (selectedCategory) params.append("categoryId", selectedCategory);

    const productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product?${params.toString()}`;
    console.log("Fetching products from:", productUrl);

    const productResponse = await fetch(productUrl, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    if (!productResponse.ok) {
      console.error("Fetch failed:", productResponse.status, productResponse.statusText);
      if (productResponse.status === 404) {
        products = [];
        totalPages = 1;
        totalProducts = 0;
      } else {
        throw new Error(`Failed to fetch products: ${productResponse.statusText}`);
      }
    } else {
      const productData = await productResponse.json();
      console.log("Products data:", productData);

      products = Array.isArray(productData.data) ? productData.data : [];
      const paginationInfo = productData.pagination || {};
      totalPages = paginationInfo.totalPages || 1;
      totalProducts = paginationInfo.totalItems || products.length;
    }
  } catch (err) {
    error = err instanceof Error ? err.message : "Something went wrong";
    products = [];
    totalPages = 1;
    totalProducts = 0;
    console.error("Error:", error);
  }

  if (error && products.length === 0 && categories.length === 0) {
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
          <p className="text-red-300 mb-4">{error}</p>
          <Link
            href="/product"
            className="px-4 py-2 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors"
          >
            Retry
          </Link>
        </div>
      </section>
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
            ingredients from Nepal's rich soil.
          </p>
          <div className="w-full h-px bg-white/30 max-w-6xl mx-auto"></div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pb-20">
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
                <Link href={getHrefWithout("search")} className="hover:text-[#F59E0B] transition-colors">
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
                  Category: {categories.find(cat => cat._id === selectedCategory)?.categoryName || "Unknown"}
                </span>
                <Link href={getHrefWithout("category")} className="hover:text-[#F59E0B] transition-colors">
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
                <Link href={getHrefWithout("sort")} className="hover:text-[#F59E0B] transition-colors">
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
            {selectedCategory && ` in "${categories.find(cat => cat._id === selectedCategory)?.categoryName || "Unknown"}"`}
          </p>
        </div>

        {/* Category Filter - Replaces the buttons with a dropdown for mobile */}
        {!searchTerm && (
          <CategoryFilter 
            categories={categories} 
            selectedCategory={selectedCategory} 
          />
        )}

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16">
            {products.map((product, index) => (
              <div
                key={product._id}
                className="transform transition-all duration-300 hover:scale-105 w-full h-96"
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
                  ? `No Products Found in "${categories.find(cat => cat._id === selectedCategory)?.categoryName || "Unknown"}"`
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
                className="px-6 py-3 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors font-medium"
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
              })}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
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
                  href={`/product?${new URLSearchParams({
                    ...(searchTerm && { search: searchTerm }),
                    ...(selectedCategory && { category: selectedCategory }),
                    ...(sortOption !== "latest" && { sort: sortOption }),
                    page: pageNum.toString(),
                  })}`}
                  className={`w-12 h-12 flex items-center justify-center rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 ${currentPage === pageNum
                    ? "bg-[#EAB308] text-black shadow-lg shadow-[#EAB308]/50 glow-effect"
                    : "bg-[#2D2D2D] text-white hover:bg-[#3D3D3D] shadow-md"}`}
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
              })}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}