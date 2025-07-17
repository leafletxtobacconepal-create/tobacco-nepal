// "use client"

// import { useState, useEffect } from "react"
// import Image from "next/image"
// import { Button } from "@/components/ui/button"
// import { cn } from "@/lib/utils" 
// import Link from 'next/link'

// interface ImageItem {
//   _id: string
//   image: {
//     publicId: string
//     secureUrl: string
//   }
//   caption: string
//   isFeatured: boolean
//   category: string 
//   createdAt: string
//   updatedAt: string

// }

// export default function PhotoGallery() {
//   const [images, setImages] = useState<ImageItem[]>([])
//   const [filteredImages, setFilteredImages] = useState<ImageItem[]>([])
//   const [categoriesData, setCategoriesData] = useState<{ _id: string; categoryName: string }[]>([])
//   const [activeCategory, setActiveCategory] = useState("all")
//   const [loadingImages, setLoadingImages] = useState(true)
//   const [loadingCategories, setLoadingCategories] = useState(true)
//   const [errorImages, setErrorImages] = useState<string | null>(null)
//   const [errorCategories, setErrorCategories] = useState<string | null>(null)

// useEffect(() => {
//   const fetchImages = async () => {
//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/image-gallery`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`)
//       }
//       const data: { success: boolean; data: ImageItem[] } = await response.json()
//       if (data.success) {
//         setImages(data.data)
//         setFilteredImages(data.data) 
//       } else {
//         setErrorImages("Failed to fetch images.")
//       }
//     } catch (e: unknown) {
//       setErrorImages(e instanceof Error ? e.message : "An unknown error occurred while fetching images.")
//     } finally {
//       setLoadingImages(false)
//     }
//   }

//   fetchImages()
// }, [])

//   useEffect(() => {
//   const fetchCategories = async () => {
//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`)
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`)
//       }
//       const data: { success: boolean; data: { _id: string; categoryName: string }[] } = await response.json()
//       if (data.success) {
//         setCategoriesData([{ _id: "all", categoryName: "All Products" }, ...data.data])
//       } else {
//         setErrorCategories("Failed to fetch categories.")
//       }
//     } catch (e: unknown) {
//       setErrorCategories(e instanceof Error ? e.message : "An unknown error occurred while fetching categories.")
//     } finally {
//       setLoadingCategories(false)
//     }
//   }

//   fetchCategories()
// }, [])

//   useEffect(() => {
//     if (activeCategory === "all") {
//       setFilteredImages(images)
//     } else {
//       setFilteredImages(images.filter((image) => image.category === activeCategory))
//     }
//   }, [activeCategory, images])

//   if (loadingImages || loadingCategories) {
//     return <div className="flex min-h-screen items-center justify-center bg-black text-white">Loading gallery...</div>
//   }

//   if (errorImages || errorCategories) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-black text-red-500">
//         Error: {errorImages || errorCategories}
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-black text-white">
  
//       <section className="relative h-[500px] flex items-center justify-center text-center px-4 py-12 md:py-24 lg:py-32 overflow-hidden">
       
//         <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80 z-10" />

//         <div
//           className="absolute inset-0 bg-cover bg-center opacity-20"
//           style={{ backgroundImage: "url(/placeholder.svg?height=500&width=1200)" }}
//         />
//         <div className="relative z-20 space-y-6">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-400 drop-shadow-lg">Photo Gallery</h1>
//           <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
//             Explore our visual journey through product photography, videography, farming practices, and production
//             processes.
//           </p>
        
//                 <div className="flex justify-center space-x-4 p-4">
//                     <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
//                         <Link href="/product">
//                             View Products
//                         </Link>
//                     </button>
//                     <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
//                         Learn More
//                     </button>
//                 </div>
//         </div>
//       </section>

//       {/* Category Filter */}
//       <section className="py-8 px-4 md:px-6 lg:px-8 flex justify-center">
//         <div className="flex flex-wrap gap-2 p-1 bg-gray-800 rounded-lg shadow-inner">
//           {categoriesData.map((category) => (
//             <Button
//               key={category._id}
//               onClick={() => setActiveCategory(category._id)}
//               className={cn(
//                 "px-4 py-2 rounded-md text-sm font-medium transition-colors",
//                 activeCategory === category._id
//                   ? "bg-yellow-500 text-black hover:bg-yellow-600"
//                   : "bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white",
//               )}
//             >
//               {category.categoryName}
//             </Button>
//           ))}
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
//             <div className="col-span-full text-center text-gray-400 text-lg">No images found for this category.</div>
//           )}
//         </div>
//       </section>
//     </div>
//   )
// }


import { Button } from "@/components/ui/button";
import Link from "next/link";
import CategoryFilter from "./CategoryFilter";
import { ImageItem } from "../../types";
import { Category } from "@/app/types";

export default async function PhotoGallery() {
  let images: ImageItem[] = [];
  let categories: Category[] = [];
  let error: string | undefined;

  // Fetch images
  try {
    const imagesResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/image-gallery`, {
      cache: "no-store", 
    });
    if (!imagesResponse.ok) {
      throw new Error(`HTTP error! status: ${imagesResponse.status}`);
    }
    const imagesData: { success: boolean; data: ImageItem[] } = await imagesResponse.json();
    if (imagesData.success) {
      images = imagesData.data;
    } else {
      error = "Failed to fetch images.";
    }
  } catch (u: unknown) {
    error = u instanceof Error ? u.message : "An unknown error occurred while fetching images.";
  }

  // Fetch categories
  try {
    const categoriesResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, {
      cache: "no-store",
    });
    if (!categoriesResponse.ok) {
      throw new Error(`HTTP error! status: ${categoriesResponse.status}`);
    }
    const categoriesData: { success: boolean; data: Category[] } = await categoriesResponse.json();
    if (categoriesData.success) {
      categories = [{ _id: "all", categoryName: "All Products" }, ...categoriesData.data];
    } else {
      error = error || "Failed to fetch categories.";
    }
  } catch (e: unknown) {
    error = error || (e instanceof Error ? e.message : "An unknown error occurred while fetching categories.");
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-red-500">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-center px-4 py-12 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(/placeholder.svg?height=500&width=1200)" }}
        />
        <div className="relative z-20 space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-400 drop-shadow-lg">
            Photo Gallery
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
            Explore our visual journey through product photography, videography, farming practices, and production
            processes.
          </p>
          <div className="flex justify-center space-x-4 p-4">
            <Button
              asChild
              className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors"
            >
              <Link href="/product">View Products</Link>
            </Button>
            <Button
              className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Category Filter (Client Component) */}
      <section className="py-8 px-4 md:px-6 lg:px-8">
        <CategoryFilter categories={categories} images={images} />
      </section>
    </div>
  );
}