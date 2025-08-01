// "use client";

// import { useState, useEffect } from "react";


// import Image from "next/image";
// import { Category, ImageItem } from "../../../types";

// interface CategoryFilterProps {
//   categories: Category[];
//   images: ImageItem[];
// }

// export default function CategoryFilter({ categories, images }: CategoryFilterProps) {
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [filteredImages, setFilteredImages] = useState<ImageItem[]>(images);

//   useEffect(() => {
//     if (activeCategory === "all") {
//       setFilteredImages(images);
//     } else {
//       setFilteredImages(images.filter((image) => image.category === activeCategory));
//     }
//   }, [activeCategory, images]);

//   return (
//     <>
//       {/* Category Buttons */}
//       <section className="py-8 px-4 md:px-6 lg:px-8 flex justify-center">
//         <div className="flex flex-wrap gap-2 p-1 bg-gray-800 rounded-lg shadow-inner">
//           {categories.map((category) => (
//   <button
//     key={category._id}
//     onClick={() => setActiveCategory(category._id)}
//     className={
//       activeCategory === category._id
//         ? "px-4 py-2 rounded-md text-sm font-medium transition-colors bg-yellow-500 text-black hover:bg-yellow-600"
//         : "px-4 py-2 rounded-md text-sm font-medium transition-colors bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white"
//     }
//   >
//     {category.categoryName}
//   </button>
// ))}

          
//         </div>
//       </section>


//       {/* Image Grid */}
//       <section className="py-8 px-4 md:px-6 lg:px-8">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
//           {filteredImages.length > 0 ? (
//             filteredImages.map((item) => (
//               <div
//                 key={item._id}
//                 className="relative group overflow-hidden rounded-lg shadow-lg border border-gray-700 transition-transform transform hover:scale-105"
//               >
//                 <Image
//                   src={item.image.secureUrl || "/placeholder.svg"}
//                   alt={item.caption || "Gallery image"}
//                   width={600}
//                   height={400}
//                   className="w-full h-60 object-cover transition-opacity group-hover:opacity-80"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
//                   <p className="text-white text-sm font-medium">{item.caption}</p>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="col-span-full text-center text-gray-400 text-lg">
//               No images found for this category.
//             </div>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }



"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Category, ImageItem } from "../../../types";

interface Pagination {
  totalPages: number;
  totalItems: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}

interface CategoryFilterProps {
  categories: Category[];
  images: ImageItem[];
  pagination: Pagination;
}

export default function CategoryFilter({ categories, images, pagination }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [filteredImages, setFilteredImages] = useState<ImageItem[]>(images);
  const { totalPages,  currentPage,  } = pagination;

  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredImages(images);
    } else {
      setFilteredImages(images.filter((image) => image.category === activeCategory));
    }
  }, [activeCategory, images]);

  // Generate page numbers for pagination
  const maxPageButtons = 5; // Maximum number of page buttons to show
  const pageRange = Math.floor(maxPageButtons / 2);
  const startPage = Math.max(1, currentPage - pageRange);
  const endPage = Math.min(totalPages, startPage + maxPageButtons - 1);

  // Generate page numbers array
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  return (
    <>
      {/* Category Buttons */}
      <section className="py-8 px-4 md:px-6 lg:px-8 flex justify-center">
        <div className="flex flex-wrap gap-2 p-1 bg-gray-800 rounded-lg shadow-inner">
          {categories.map((category) => (
            <button
              key={category._id}
              onClick={() => setActiveCategory(category._id)}
              className={
                activeCategory === category._id
                  ? "px-4 py-2 rounded-md text-sm font-medium transition-colors bg-yellow-500 text-black hover:bg-yellow-600"
                  : "px-4 py-2 rounded-md text-sm font-medium transition-colors bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white"
              }
            >
              {category.categoryName}
            </button>
          ))}
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-8 px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredImages.length > 0 ? (
            filteredImages.map((item) => (
              <div
                key={item._id}
                className="relative group overflow-hidden rounded-lg shadow-lg border border-gray-700 transition-transform transform hover:scale-105"
              >
                <Image
                  src={item.image.secureUrl || "/placeholder.svg"}
                  alt={item.caption || "Gallery image"}
                  width={600}
                  height={400}
                  className="w-full h-60 object-cover transition-opacity group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-medium">{item.caption}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 text-lg">
              No images found for this category.
            </div>
          )}
        </div>
      </section>

      {/* Pagination */}
      {totalPages > 0 && (
        <section className="py-8 px-4 md:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-center items-center mt-8 space-y-4 sm:space-y-0 sm:space-x-4 text-white">
           
            <div className="flex items-center gap-2">
              <button
                className="bg-gray-800 text-white px-4 py-2 rounded-lg disabled:opacity-50 hover:bg-gray-700 transition-all duration-200"
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                <Link href={`?page=${currentPage - 1}`}>← </Link>
              </button>
              {pageNumbers.map((page) => (
                <button
                  key={page}
                  className={`px-4 py-2 rounded-lg ${
                    currentPage === page
                      ? "bg-[#EAB308] text-black"
                      : "bg-gray-800 text-white hover:bg-gray-700"
                  } transition-all duration-200`}
                  aria-label={`Page ${page}`}
                >
                  <Link href={`?page=${page}`}>{page}</Link>
                </button>
              ))}
              <button
                className="bg-gray-800 text-white px-4 py-2 rounded-lg disabled:opacity-50 hover:bg-gray-700 transition-all duration-200"
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                <Link href={`?page=${currentPage + 1}`}> →</Link>
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}