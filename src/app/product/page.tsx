// "use client";
// import { useState, useEffect, useCallback } from "react";
// import Image from "next/image";
// import image1 from "../../../public/images/i-1.png";
// import image2 from "../../../public/images/i-2.png";
// import image4 from "../../../public/images/i-3.png";
// import image3 from "../../../public/images/i.png";
// import { Category, Product } from "../types";
// import ProductCard from "../../../components/product/ProductCard";

// const ProductSkeleton = () => (
//   <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden animate-pulse">
//     <div className="bg-gray-700 h-48"></div>
//     <div className="p-6">
//       <div className="h-6 bg-gray-700 rounded mb-3"></div>
//       <div className="h-4 bg-gray-700 rounded w-3/4"></div>
//     </div>
//   </div>
// );

// export default function ProductPage() {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<string>("");
//   const [currentPage, setCurrentPage] = useState<number>(1);
//   const [totalPages, setTotalPages] = useState<number>(1);
//   const [totalProducts, setTotalProducts] = useState<number>(0);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchTerm, setSearchTerm] = useState<string>("");
//   const [sortOption, setSortOption] = useState<string>("latest");

//   const ITEMS_PER_PAGE = 12;

//   const fetchData = useCallback(async (search: string, category: string, sort: string, page: number) => {
//     setLoading(true);
//     setError(null);
//     try {

//       const categoryResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, {
//         method: "GET",
//         headers: { "Content-Type": "application/json" },
//         cache: "no-store",
//       });

//       if (!categoryResponse.ok) throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`);

//       const categoryData = await categoryResponse.json();
//       const categoriesArray = Array.isArray(categoryData)
//         ? categoryData
//         : Array.isArray(categoryData.data)
//           ? categoryData.data : [];
//       const validCategories = categoriesArray.filter(
//         (cat: unknown): cat is Category =>
//           typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat
//       );
//       setCategories(validCategories);


//       let productUrl: string;
//       const params = new URLSearchParams();
//       params.append("page", page.toString());
//       params.append("limit", ITEMS_PER_PAGE.toString());
//       params.append("sortOrder", sort); 

//       if (search.trim()) {
//         productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product/search/name`;
//         params.append("name", search.trim());
//       } else if (category) {
//         productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product/category/filter`;
//         params.append("categoryId", category);
//       } else {
//         productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product/sort/product`;
//       }

//       console.log(`Fetching products from: ${productUrl}?${params.toString()}`); 

//       const productResponse = await fetch(`${productUrl}?${params.toString()}`, {
//         method: "GET",
//         headers: { "Content-Type": "application/json" },
//         cache: "no-store",
//       });

//       if (!productResponse.ok) {
//         if (productResponse.status === 404) {
//           setProducts([]);
//           setTotalPages(1);
//           setTotalProducts(0);
//         } else {
//           throw new Error(`Failed to fetch products: ${productResponse.statusText}`);
//         }
//       } else {
//         const productData = await productResponse.json();
//         console.log("Product API response:", productData); // Debug log

//         let productsArray: Product[] = [];
//         let paginationInfo = null;

//         if (Array.isArray(productData)) {
//           productsArray = productData;
//         } else if (productData.data) {
//           productsArray = Array.isArray(productData.data) ? productData.data : [];
//           paginationInfo = productData.pagination;
//         } else if (productData.products) {
//           productsArray = Array.isArray(productData.products) ? productData.products : [];
//           paginationInfo = productData.pagination;
//         } else {
//           throw new Error("Products data is not an array");
//         }

//         const adjustedProducts = productsArray.map((p: Product) => ({
//           _id: p._id,
//           name: p.name,
//           description: p.description,
//           flavorProfile: p.flavorProfile || "",
//           tobaccoContent: p.tobaccoContent || 0,
//           packType: p.packType || "",
//           isFeatured: p.isFeatured || false,
//           category: p.category || "",
//           brand: p.brand || "",
//           images: p.images || [],
//           createdAt: p.createdAt || "", // Safe with updated Product interface
//         }));

//         console.log("Adjusted products:", adjustedProducts); // Debug log
//         setProducts(adjustedProducts);

//         if (paginationInfo) {
//           setTotalPages(paginationInfo.totalPages || 1);
//           setTotalProducts(paginationInfo.totalItems || paginationInfo.total || adjustedProducts.length);
//         } else {
//           setTotalPages(Math.ceil(adjustedProducts.length / ITEMS_PER_PAGE));
//           setTotalProducts(adjustedProducts.length);
//         }
//       }
//     } catch (err) {
//       console.error("Error fetching data:", err);
//       setError(err instanceof Error ? err.message : "Something went wrong");
//       setProducts([]);
//       setTotalPages(1);
//       setTotalProducts(0);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     const handler = setTimeout(() => {
//       fetchData(searchTerm, selectedCategory, sortOption, currentPage);
//     }, 300);
//     return () => clearTimeout(handler);
//   }, [searchTerm, selectedCategory, sortOption, currentPage, fetchData]);

//   useEffect(() => {
//     if (categories.length > 0 && !selectedCategory) {
//       setSelectedCategory("");
//     }
//   }, [categories, selectedCategory]);

//   const handleCategoryChange = (categoryId: string) => {
//     if (categoryId !== selectedCategory) {
//       setSelectedCategory(categoryId);
//       setCurrentPage(1);
//       setSearchTerm("");
//     }
//   };

//   const handlePageChange = (page: number) => {
//     if (page >= 1 && page <= totalPages) {
//       setCurrentPage(page);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   };

//   const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchTerm(e.target.value);
//     setCurrentPage(1);
//     if (e.target.value.trim()) {
//       setSelectedCategory("");
//     }
//   };

//   const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const newSortOption = e.target.value;
//     setSortOption(newSortOption);
//     setCurrentPage(1);
//     console.log(`Sort option changed to: ${newSortOption}`); // Debug log
//   };

//   const handleClearSearch = () => {
//     setSearchTerm("");
//     setCurrentPage(1);
//     setSortOption("latest");
//     setSelectedCategory("");
//   };

//   if (loading) {
//     return (
//       <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black min-h-screen">
//         <div className="text-center py-20 px-6">
//           <div className="animate-pulse">
//             <div className="h-12 bg-gradient-to-r from-[#EAB308] to-[#F59E0B] rounded-lg mb-6 mx-auto max-w-2xl"></div>
//             <div className="h-6 bg-gradient-to-r from-[#D2863C] to-[#BE6B22] rounded-lg mx-auto max-w-2xl"></div>
//           </div>
//         </div>
//         <div className="max-w-7xl mx-auto px-6 pb-20">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <ProductSkeleton key={i} />
//             ))}
//           </div>
//         </div>
//       </section>
//     );
//   }

//   if (error && products.length === 0 && categories.length === 0) {
//     return (
//       <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black min-h-screen flex items-center justify-center">
//         <div className="text-center p-8 bg-red-900/20 border border-red-500/30 rounded-2xl backdrop-blur-sm">
//           <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
//             />
//           </svg>
//           <h3 className="text-xl font-bold text-red-400 mb-2">Oops! Something went wrong</h3>
//           <p className="text-red-300 mb-4">{error}</p>
//           <button
//             onClick={() => fetchData(searchTerm, selectedCategory, sortOption, currentPage)}
//             className="px-4 py-2 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors"
//           >
//             Retry
//           </button>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black min-h-screen relative overflow-hidden">
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-[#EAB308] rounded-full blur-3xl"></div>
//         <div className="absolute top-40 right-20 w-96 h-96 bg-[#D2863C] rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-[#BE6B22] rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative text-center py-20 px-6">
//         <div className="max-w-6xl mx-auto">
//           <div className="inline-block mb-6">
//             <h1 className="text-6xl md:text-7xl font-bold font-['Poppins'] leading-tight bg-gradient-to-r from-[#EAB308] via-[#F59E0B] to-[#EAB308] bg-clip-text text-transparent animate-pulse">
//               Our Premium Products
//             </h1>
//             <div className="h-1 bg-gradient-to-r from-transparent via-[#EAB308] to-transparent mt-4"></div>
//           </div>
//           <p className="text-xl font-medium font-['Montserrat'] leading-8 max-w-4xl mx-auto bg-gradient-to-r from-[#D2863C] via-[#BE6B22] to-[#D2863C] bg-clip-text text-transparent mb-8">
//             Discover our extensive selection of high-quality tobacco products, each expertly crafted with the finest
//             ingredients from Nepal’s rich soil.
//           </p>
//           <div className="w-full h-px bg-white/30 max-w-6xl mx-auto"></div>
//         </div>
//       </div>

//       <div className="relative max-w-7xl mx-auto px-6 pb-20">
//         {/* Search and Sort Controls */}
//         <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-8">
//           <div className="relative w-full lg:w-[300px] group">
//             <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
//               <svg
//                 className="w-6 h-6 text-gray-400 group-focus-within:text-[#EAB308] transition-colors"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                 />
//               </svg>
//             </div>
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={handleSearchChange}
//               placeholder="Search Products"
//               className="w-full pl-14 pr-14 py-4 bg-white/95 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-transparent focus:border-[#EAB308] focus:outline-none focus:ring-4 focus:ring-[#EAB308]/20 transition-all placeholder-gray-500 text-base shadow-xl hover:shadow-2xl"
//             />
//             {searchTerm && (
//               <button
//                 onClick={handleClearSearch}
//                 className="absolute inset-y-0 right-0 pr-5 flex items-center text-gray-400 hover:text-[#EAB308] transition-colors"
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             )}
//             <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308]/20 to-[#F59E0B]/20 rounded-2xl -z-10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
//           </div>

//           <div className="relative w-full lg:w-[300px] group">
//             <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
//               <svg
//                 className="w-6 h-6 text-gray-400 group-focus-within:text-[#EAB308] transition-colors"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
//                 />
//               </svg>
//             </div>
//             <select
//               value={sortOption}
//               onChange={handleSortChange}
//               className="w-full pl-14 pr-14 py-4 bg-white/95 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-transparent focus:border-[#EAB308] focus:outline-none focus:ring-4 focus:ring-[#EAB308]/20 transition-all appearance-none cursor-pointer text-base shadow-xl hover:shadow-2xl"
//             >
//               <option value="latest">Sort by Latest</option>
//               <option value="oldest">Sort by Oldest</option>
//             </select>
//             <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none">
//               <svg
//                 className="w-6 h-6 text-gray-400 group-focus-within:text-[#EAB308] transition-colors"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//             <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308]/20 to-[#F59E0B]/20 rounded-2xl -z-10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
//           </div>
//         </div>

//         {/* Active Filters Display */}
//         {(searchTerm || selectedCategory || sortOption !== "latest") && (
//           <div className="flex flex-wrap gap-3 mb-8">
//             {searchTerm && (
//               <div className="flex items-center gap-2 bg-[#EAB308]/20 text-[#EAB308] px-4 py-2 rounded-full">
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//                 <span className="text-sm font-medium">Search: {searchTerm}</span>
//                 <button onClick={handleClearSearch} className="hover:text-[#F59E0B] transition-colors">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </button>
//               </div>
//             )}
//             {selectedCategory && (
//               <div className="flex items-center gap-2 bg-[#D2863C]/20 text-[#D2863C] px-4 py-2 rounded-full">
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
//                 </svg>
//                 <span className="text-sm font-medium">
//                   Category: {categories.find(cat => cat._id === selectedCategory)?.categoryName}
//                 </span>
//               </div>
//             )}
//             {sortOption !== "latest" && (
//               <div className="flex items-center gap-2 bg-[#BE6B22]/20 text-[#BE6B22] px-4 py-2 rounded-full">
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
//                 </svg>
//                 <span className="text-sm font-medium">
//                   Sort: {sortOption === "oldest" ? "Oldest First" : "Latest First"}
//                 </span>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Results Counter */}
//         <div className="text-center mb-8">
//           <p className="text-[#D2863C] text-lg font-medium">
//             Showing <span className="text-[#EAB308] font-bold">{products.length}</span> of{" "}
//             <span className="text-[#EAB308] font-bold">{totalProducts}</span> products
//             {searchTerm && ` for "${searchTerm}"`}
//           </p>
//         </div>

//         {/* Category Filter Buttons - Only show when not searching */}
//         {!searchTerm && (
//           <div className="flex flex-wrap justify-center gap-6 mb-16">
//             <button
//               onClick={() => handleCategoryChange("")}
//               className={`relative flex flex-col items-center justify-center px-10 py-4 rounded-3xl text-base font-bold transition-all duration-500 min-w-[220px] group transform hover:scale-105 ${selectedCategory === ""
//                   ? "bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#F59E0B] text-[#92400E] shadow-2xl shadow-[#EAB308]/30"
//                   : "bg-gradient-to-br from-[#F9FAFB] via-[#F3F4F6] to-[#E5E7EB] text-[#4B5563] hover:from-[#F3F4F6] hover:to-[#D1D5DB] shadow-xl hover:shadow-2xl"
//                 }`}
//             >
//               <Image
//                 src={image3}
//                 alt="All Categories"
//                 width={48}
//                 height={48}
//                 className=""
//               />
//               <span className="relative z-10">All Categories</span>
//               {selectedCategory === "" && (
//                 <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#EAB308] rounded-full animate-bounce"></div>
//               )}
//             </button>
//             {categories.map((category) => {
//               const getCategoryImage = (categoryName: string) => {
//                 switch (categoryName.toLowerCase()) {
//                   case "plain pan masala":
//                     return image1;
//                   case "gutkhha":
//                     return image3;
//                   case "processed supari":
//                     return image2;
//                   case "chewing tobacco":
//                     return image4;
//                   default:
//                     return image3;
//                 }
//               };

//               const isActive = selectedCategory === category._id;

//               return (
//                 <button
//                   key={category._id}
//                   onClick={() => handleCategoryChange(category._id)}
//                   className={`relative flex flex-col items-center justify-center px-10 py-4 rounded-3xl text-base font-bold transition-all duration-500 min-w-[220px] group transform hover:scale-105 ${isActive
//                       ? "bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#F59E0B] text-[#92400E] shadow-2xl shadow-[#EAB308]/30"
//                       : "bg-gradient-to-br from-[#F9FAFB] via-[#F3F4F6] to-[#E5E7EB] text-[#4B5563] hover:from-[#F3F4F6] hover:to-[#D1D5DB] shadow-xl hover:shadow-2xl"
//                     }`}
//                 >
//                   <Image
//                     src={getCategoryImage(category.categoryName)}
//                     alt={category.categoryName}
//                     width={48}
//                     height={48}
//                     className=""
//                   />
//                   <span className="relative z-10">{category.categoryName}</span>
//                   {isActive && (
//                     <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#EAB308] rounded-full animate-bounce"></div>
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         )}

//         {/* Products Grid */}
//         {products.length > 0 ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
//             {products.map((product, index) => (
//               <div
//                 key={product._id}
//                 className="transform transition-all duration-300 hover:scale-105"
//                 style={{
//                   animationDelay: `${index * 100}ms`,
//                 }}
//               >
//                 <ProductCard product={product} />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-20">
//             <svg className="w-24 h-24 text-gray-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={1}
//                 d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 6.5a3 3 0 11-6 0 3 3 0 016 0z"
//               />
//             </svg>
//             <h3 className="text-2xl font-bold text-[#EAB308] mb-4">
//               {searchTerm ? `No Products Found for "${searchTerm}"` : "No Products Found"}
//             </h3>
//             <p className="text-[#D2863C] text-lg mb-6">
//               {searchTerm
//                 ? "Try adjusting your search term or browse by category"
//                 : "Try adjusting your search or filter criteria"}
//             </p>
//             {searchTerm && (
//               <button
//                 onClick={handleClearSearch}
//                 className="px-6 py-3 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors font-medium"
//               >
//                 Clear Search & Browse All
//               </button>
//             )}
//           </div>
//         )}

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="flex justify-center items-center gap-3">
//             <button
//               onClick={() => handlePageChange(currentPage - 1)}
//               disabled={currentPage === 1}
//               className="p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//               </svg>
//             </button>

//             {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//               let pageNum;
//               if (totalPages <= 5) {
//                 pageNum = i + 1;
//               } else if (currentPage <= 3) {
//                 pageNum = i + 1;
//               } else if (currentPage >= totalPages - 2) {
//                 pageNum = totalPages - 4 + i;
//               } else {
//                 pageNum = currentPage - 2 + i;
//               }

//               return (
//                 <button
//                   key={pageNum}
//                   onClick={() => handlePageChange(pageNum)}
//                   className={`w-12 h-12 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 ${currentPage === pageNum
//                       ? "bg-gradient-to-r from-[#EAB308] to-[#F59E0B] text-black shadow-lg shadow-[#EAB308]/30"
//                       : "bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] shadow-lg hover:shadow-xl"
//                     }`}
//                 >
//                   {pageNum}
//                 </button>
//               );
//             })}

//             <button
//               onClick={() => handlePageChange(currentPage + 1)}
//               disabled={currentPage === totalPages}
//               className="p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//               </svg>
//             </button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }


"use client";
import { useState, useEffect, useCallback } from "react";
// import { useSearchParams } from "next/navigation";
import Image from "next/image";
import image1 from "../../../public/images/i-1.png";
import image2 from "../../../public/images/i-2.png";
import image4 from "../../../public/images/i-3.png";
import image3 from "../../../public/images/i.png";
import { Category, Product } from "../types";
import ProductCard from "../../../components/product/ProductCard";

const ProductSkeleton = () => (
  <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden animate-pulse">
    <div className="bg-gray-700 h-48"></div>
    <div className="p-6">
      <div className="h-6 bg-gray-700 rounded mb-3"></div>
      <div className="h-4 bg-gray-700 rounded w-3/4"></div>
    </div>
  </div>
);

export default function ProductPage() {
  // const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortOption, setSortOption] = useState<string>("latest");

  const ITEMS_PER_PAGE = 12;

  const fetchData = useCallback(
    async (search: string, category: string, sort: string, page: number) => {
      setLoading(true);
      setError(null);
      try {
        const categoryResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        if (!categoryResponse.ok) throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`);

        const categoryData = await categoryResponse.json();
        const categoriesArray = Array.isArray(categoryData)
          ? categoryData
          : Array.isArray(categoryData.data)
            ? categoryData.data
            : [];
        const validCategories = categoriesArray.filter(
          (cat: unknown): cat is Category =>
            typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat
        );
        setCategories(validCategories);

        let productUrl: string;
        const params = new URLSearchParams();
        params.append("page", page.toString());
        params.append("limit", ITEMS_PER_PAGE.toString());
        params.append("sortOrder", sort);

        if (search.trim()) {
          productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product/search/name`;
          params.append("name", search.trim());
        } else if (category) {
          productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product/category/filter`;
          params.append("categoryId", category);
        } else {
          productUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/product/sort/product`;
        }

        const productResponse = await fetch(`${productUrl}?${params.toString()}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        if (!productResponse.ok) {
          if (productResponse.status === 404) {
            setProducts([]);
            setTotalPages(1);
            setTotalProducts(0);
          } else {
            throw new Error(`Failed to fetch products: ${productResponse.statusText}`);
          }
        } else {
          const productData = await productResponse.json();

          let productsArray: Product[] = [];
          let paginationInfo = null;

          if (Array.isArray(productData)) {
            productsArray = productData;
          } else if (productData.data) {
            productsArray = Array.isArray(productData.data) ? productData.data : [];
            paginationInfo = productData.pagination;
          } else if (productData.products) {
            productsArray = Array.isArray(productData.products) ? productData.products : [];
            paginationInfo = productData.pagination;
          } else {
            throw new Error("Products data is not an array");
          }

          const adjustedProducts = productsArray.map((p: Product) => ({
            _id: p._id,
            name: p.name,
            description: p.description,
            flavorProfile: p.flavorProfile || "",
            tobaccoContent: p.tobaccoContent || 0,
            packType: p.packType || "",
            isFeatured: p.isFeatured || false,
            category: p.category || "",
            brand: p.brand || "",
            images: p.images || [],
            createdAt: p.createdAt || "",
          }));

          setProducts(adjustedProducts);

          if (paginationInfo) {
            setTotalPages(paginationInfo.totalPages || 1);
            setTotalProducts(paginationInfo.totalItems || paginationInfo.total || adjustedProducts.length);
          } else {
            setTotalPages(Math.ceil(adjustedProducts.length / ITEMS_PER_PAGE));
            setTotalProducts(adjustedProducts.length);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
        setProducts([]);
        setTotalPages(1);
        setTotalProducts(0);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // useEffect(() => {
  //   const categoryFromUrl = searchParams.get("category");
  //   if (categoryFromUrl && categoryFromUrl !== selectedCategory) {
  //     setSelectedCategory(categoryFromUrl);
  //     setCurrentPage(1);
  //     setSearchTerm("");
  //   }
  // }, [searchParams, selectedCategory]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchData(searchTerm, selectedCategory, sortOption, currentPage);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm, selectedCategory, sortOption, currentPage, fetchData]);

  // useEffect(() => {
  //   if (categories.length > 0 && !selectedCategory && !searchParams.get("category")) {
  //     setSelectedCategory("");
  //   }
  // }, [categories, selectedCategory, searchParams]);

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId !== selectedCategory) {
      setSelectedCategory(categoryId);
      setCurrentPage(1);
      setSearchTerm("");
      window.history.pushState({}, "", `/product?category=${categoryId}`);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
    if (e.target.value.trim()) {
      setSelectedCategory("");
      window.history.pushState({}, "", "/product");
    }
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSortOption = e.target.value;
    setSortOption(newSortOption);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
    setSortOption("latest");
    setSelectedCategory("");
    window.history.pushState({}, "", "/product");
  };

  if (loading) {
    return (
      <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black min-h-screen">
        <div className="text-center py-20 px-6">
          <div className="animate-pulse">
            <div className="h-12 bg-gradient-to-r from-[#EAB308] to-[#F59E0B] rounded-lg mb-6 mx-auto max-w-2xl"></div>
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
    );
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
          <button
            onClick={() => fetchData(searchTerm, selectedCategory, sortOption, currentPage)}
            className="px-4 py-2 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors"
          >
            Retry
          </button>
        </div>
      </section>
    );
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
            ingredients from Nepal’s rich soil.
          </p>
          <div className="w-full h-px bg-white/30 max-w-6xl mx-auto"></div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pb-20">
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
              className="w-full pl-14 pr-14 py-4 bg-white/95 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-transparent focus:border-[#EAB308] focus:outline-none focus:ring-4 focus:ring-[#EAB308]/20 transition-all placeholder-gray-500 text-base shadow-xl hover:shadow-2xl"
            />
            {searchTerm && (
              <button
                onClick={handleClearSearch}
                className="absolute inset-y-0 right-0 pr-5 flex items-center text-gray-400 hover:text-[#EAB308] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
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
              <option value="latest">Sort by Latest</option>
              <option value="oldest">Sort by Oldest</option>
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

        {(searchTerm || selectedCategory || sortOption !== "latest") && (
          <div className="flex flex-wrap gap-3 mb-8">
            {searchTerm && (
              <div className="flex items-center gap-2 bg-[#EAB308]/20 text-[#EAB308] px-4 py-2 rounded-full">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-sm font-medium">Search: {searchTerm}</span>
                <button onClick={handleClearSearch} className="hover:text-[#F59E0B] transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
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
              </div>
            )}
          </div>
        )}

        <div className="text-center mb-8">
          <p className="text-[#D2863C] text-lg font-medium">
            Showing <span className="text-[#EAB308] font-bold">{products.length}</span> of{" "}
            <span className="text-[#EAB308] font-bold">{totalProducts}</span> products
            {searchTerm && ` for "${searchTerm}"`}
            {selectedCategory && ` in "${categories.find(cat => cat._id === selectedCategory)?.categoryName || "Unknown"}"`}
          </p>
        </div>

        {!searchTerm && (
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <button
              onClick={() => handleCategoryChange("")}
              className={`relative flex flex-col items-center justify-center px-10 py-4 rounded-3xl text-base font-bold transition-all duration-500 min-w-[220px] group transform hover:scale-105 ${selectedCategory === ""
                  ? "bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#F59E0B] text-[#92400E] shadow-2xl shadow-[#EAB308]/30"
                  : "bg-gradient-to-br from-[#F9FAFB] via-[#F3F4F6] to-[#E5E7EB] text-[#4B5563] hover:from-[#F3F4F6] hover:to-[#D1D5DB] shadow-xl hover:shadow-2xl"
                }`}
            >
              <Image
                src={image3}
                alt="All Categories"
                width={48}
                height={48}
                className=""
              />
              <span className="relative z-10">All Categories</span>
              {selectedCategory === "" && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#EAB308] rounded-full animate-bounce"></div>
              )}
            </button>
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

              const isActive = selectedCategory === category._id;

              return (
                <button
                  key={category._id}
                  onClick={() => handleCategoryChange(category._id)}
                  className={`relative flex flex-col items-center justify-center px-10 py-4 rounded-3xl text-base font-bold transition-all duration-500 min-w-[220px] group transform hover:scale-105 ${isActive
                      ? "bg-gradient-to-br from-[#FEF3C7] via-[#FDE68A] to-[#F59E0B] text-[#92400E] shadow-2xl shadow-[#EAB308]/30"
                      : "bg-gradient-to-br from-[#F9FAFB] via-[#F3F4F6] to-[#E5E7EB] text-[#4B5563] hover:from-[#F3F4F6] hover:to-[#D1D5DB] shadow-xl hover:shadow-2xl"
                    }`}
                >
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
              );
            })}
          </div>
        )}

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
            {products.map((product, index) => (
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
              <button
                onClick={handleClearSearch}
                className="px-6 py-3 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors font-medium"
              >
                Clear Search & Browse All
              </button>
            )}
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
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`w-12 h-12 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 ${currentPage === pageNum
                      ? "bg-gradient-to-r from-[#EAB308] to-[#F59E0B] text-black shadow-lg shadow-[#EAB308]/30"
                      : "bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] shadow-lg hover:shadow-xl"
                    }`}
                >
                  {pageNum}
                </button>
              );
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
  );
}