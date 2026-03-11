// // components/homepage/FeaturedProductsSlider.tsx
// "use client";
// import * as React from "react";
// import ProductCard from "../product/ProductCard";
// import { Product } from "../../../types";
// import Link from "next/link";

// interface FeaturedProductsSliderProps {
//   products: Product[];
// }

// export default function FeaturedProductsSlider({ products }: FeaturedProductsSliderProps) {
//   const [currentIndex, setCurrentIndex] = React.useState(0);
//   const [slidesToShow, setSlidesToShow] = React.useState(1);
//   const [isDragging, setIsDragging] = React.useState(false);
//   const [startPos, setStartPos] = React.useState(0);
//   const [currentTranslate, setCurrentTranslate] = React.useState(0);
//   const [prevTranslate, setPrevTranslate] = React.useState(0);
//   const [noTransitionNext, setNoTransitionNext] = React.useState(false);
//   const intervalRef = React.useRef<NodeJS.Timeout | null>(null);
//   const originalProductsLength = products.length;
//   const extendedProducts = [...products, ...products]; // Duplicate for seamless loop
//   const totalSlides = extendedProducts.length;

//   // Responsive slidesToShow
//   React.useEffect(() => {
//     const updateSlidesToShow = () => {
//       if (window.innerWidth < 640) {
//         setSlidesToShow(1);
//       } else if (window.innerWidth < 1024) {
//         setSlidesToShow(3);
//       } else {
//         setSlidesToShow(5);
//       }
//     };

//     updateSlidesToShow();
//     window.addEventListener("resize", updateSlidesToShow);
//     return () => window.removeEventListener("resize", updateSlidesToShow);
//   }, []);

//   // Update prevTranslate when index or slidesToShow changes
//   React.useEffect(() => {
//     setPrevTranslate(-currentIndex * (100 / slidesToShow));
//   }, [currentIndex, slidesToShow]);

//   // Reset noTransitionNext after render
//   React.useEffect(() => {
//     if (noTransitionNext) {
//       const timer = setTimeout(() => setNoTransitionNext(false), 0);
//       return () => clearTimeout(timer);
//     }
//   }, [noTransitionNext]);

//   // Initial index for loop
//   React.useEffect(() => {
//     const startIndex = originalProductsLength;
//     setCurrentIndex(startIndex);
//     const startTranslate = -startIndex * (100 / slidesToShow);
//     setCurrentTranslate(startTranslate);
//     setPrevTranslate(startTranslate);
//   }, [originalProductsLength, slidesToShow]);

//   // Auto-slide
//   React.useEffect(() => {
//     if (intervalRef.current) clearInterval(intervalRef.current);

//     const interval = setInterval(() => {
//       if (!isDragging) {
//         setCurrentIndex((prev) => {
//           let next = prev + 1;
//           let wrapping = false;
//           if (next >= totalSlides) {
//             next = originalProductsLength;
//             wrapping = true;
//           }
//           if (wrapping) {
//             setNoTransitionNext(true);
//           }
//           return next;
//         });
//       }
//     }, 3000);

//     intervalRef.current = interval;
//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, [isDragging, originalProductsLength, totalSlides, slidesToShow]);

//   // Drag handlers
//   const handleStart = (clientX: number) => {
//     if (intervalRef.current) clearInterval(intervalRef.current);
//     setIsDragging(true);
//     setStartPos(clientX);
//   };

//   const handleMove = (clientX: number) => {
//     if (!isDragging) return;
//     const delta = clientX - startPos;
//     setCurrentTranslate(prevTranslate + delta);
//   };

//   const handleEnd = () => {
//     if (!isDragging) return;
//     setIsDragging(false);

//     const movedBy = currentTranslate - prevTranslate;
//     const threshold = 50;
//     const oldIndex = currentIndex;
//     const slideWidth = 100 / slidesToShow;

//     let targetIndex = oldIndex;
//     let wrapping = false;

//     if (Math.abs(movedBy) >= threshold) {
//       if (movedBy < -threshold) {
//         // Next
//         targetIndex = oldIndex + 1;
//         if (targetIndex >= totalSlides) {
//           targetIndex = originalProductsLength;
//           wrapping = true;
//         }
//       } else if (movedBy > threshold) {
//         // Prev
//         targetIndex = oldIndex - 1;
//         if (targetIndex < originalProductsLength) {
//           targetIndex = totalSlides - 1;
//           wrapping = true;
//         }
//       }
//     }

//     if (wrapping) {
//       setNoTransitionNext(true);
//     }

//     if (targetIndex !== oldIndex) {
//       setCurrentIndex(targetIndex);
//     }
//   };

//   // Touch events
//   const handleTouchStart = (e: React.TouchEvent) => {
//     handleStart(e.touches[0].clientX);
//   };

//   const handleTouchMove = (e: React.TouchEvent) => {
//     handleMove(e.touches[0].clientX);
//   };

//   const handleTouchEnd = () => {
//     handleEnd();
//   };

//   // Mouse events
//   const handleMouseDown = (e: React.MouseEvent) => {
//     handleStart(e.clientX);
//   };

//   const handleMouseMove = (e: React.MouseEvent) => {
//     handleMove(e.clientX);
//   };

//   const handleMouseUp = () => {
//     handleEnd();
//   };

//   const handleMouseLeave = () => {
//     if (isDragging) handleEnd();
//   };

//   // Navigation buttons
//   const goToPrev = () => {
//     setCurrentIndex((prev) => {
//       let next = prev - 1;
//       let wrapping = false;
//       if (next < originalProductsLength) {
//         next = totalSlides - 1;
//         wrapping = true;
//       }
//       if (wrapping) {
//         setNoTransitionNext(true);
//       }
//       return next;
//     });
//   };

//   const goToNext = () => {
//     setCurrentIndex((prev) => {
//       let next = prev + 1;
//       let wrapping = false;
//       if (next >= totalSlides) {
//         next = originalProductsLength;
//         wrapping = true;
//       }
//       if (wrapping) {
//         setNoTransitionNext(true);
//       }
//       return next;
//     });
//   };

//   const transitionClass = (isDragging || noTransitionNext) ? "transition-none" : "transition-transform duration-500 ease-in-out";
//   const translateValue = isDragging ? currentTranslate : -currentIndex * (100 / slidesToShow);

//   return (
//     <>
//       <div
//         className="relative w-full"
//         onMouseDown={handleMouseDown}
//         onMouseMove={handleMouseMove}
//         onMouseUp={handleMouseUp}
//         onMouseLeave={handleMouseLeave}
//         onTouchStart={handleTouchStart}
//         onTouchMove={handleTouchMove}
//         onTouchEnd={handleTouchEnd}
//       >
//         <div className="overflow-hidden rounded-lg">
//           <div
//             className={`flex ${transitionClass}`}
//             style={{ transform: `translateX(${translateValue}%)` }}
//           >
//             {extendedProducts.map((product, index) => (
//               <div
//                 key={`${product._id}-${index}`}
//                 className="flex-shrink-0 px-2"
//                 style={{ width: `${100 / slidesToShow}%` }}
//               >
//                 <ProductCard product={product} />
//               </div>
//             ))}
//           </div>
//         </div>
        
//         <button
//           onClick={goToPrev}
//           className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black text-white rounded-full p-2 shadow-lg transition-colors z-10 hidden sm:block"
//         >
//           ←
//         </button>
//         <button
//           onClick={goToNext}
//           className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black text-white rounded-full p-2 shadow-lg transition-colors z-10 hidden sm:block"
//         >
//           →
//         </button>
//       </div>
//       <div className="flex justify-end my-4 mr-4">
//         <Link
//           href="/product"
//           className="text-[#EAB308] text-base font-semibold font-['Poppins'] hover:text-yellow-300"
//         >
//           View All →
//         </Link>
//       </div>
//     </>
//   );
// }

// components/homepage/FeaturedProductsSlider.tsx
"use client";
import * as React from "react";
import ProductCard from "../product/ProductCard";
import { Product } from "../../../types";
import Link from "next/link";

interface FeaturedProductsSliderProps {
  products: Product[];
}

export default function FeaturedProductsSlider({ products }: FeaturedProductsSliderProps) {
  const displayedProducts = products.slice(0, 5);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 px-2">
        {displayedProducts.map((product) => (
          <div key={product._id}>
            <ProductCard product={product} />
          </div>
        ))}
        
      </div>
      <div className="flex justify-end my-4 mr-4">
        <Link
          href="/product"
          className="text-[#EAB308] text-base font-semibold font-['Poppins'] hover:text-yellow-300 cursor-pointer"
        >
          View All →
        </Link>
      </div>
    </>
  );
}