



// import Link from "next/link";
// import CategoryFilter from "./CategoryFilter";
// import { ImageItem } from "../../../types";
// import { Category } from "@/app/types";

// export default async function PhotoGallery() {
//   let images: ImageItem[] = [];
//   let categories: Category[] = [];
//   let error: string | undefined;


//   try {
//     const imagesResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/image-gallery`, {   cache: 'no-store' });
//     if (!imagesResponse.ok) {
//       throw new Error(`HTTP error! status: ${imagesResponse.status}`);
//     }
//     const imagesData: { success: boolean; data: ImageItem[] } = await imagesResponse.json();
//     if (imagesData.success) {
//       images = imagesData.data;
//     } else {
//       error = "Failed to fetch images.";
//     }
//   } catch (u: unknown) {
//     error = u instanceof Error ? u.message : "An unknown error occurred while fetching images.";
//   }

//   // Fetch categories
//   try {
//     const categoriesResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`,  {   cache: 'no-store' });
//     if (!categoriesResponse.ok) {
//       throw new Error(`HTTP error! status: ${categoriesResponse.status}`);
//     }
//     const categoriesData: { success: boolean; data: Category[] } = await categoriesResponse.json();
//     if (categoriesData.success) {
//       categories = [{ _id: "all", categoryName: "All Products" }, ...categoriesData.data];
//     } else {
//       error = error || "Failed to fetch categories.";
//     }
//   } catch (e: unknown) {
//     error = error || (e instanceof Error ? e.message : "An unknown error occurred while fetching categories.");
//   }

//   if (error) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-black text-red-500">
//         Error: {error}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-black text-white">
//       {/* Hero Section */}
//       <section className="relative h-[500px] flex items-center justify-center text-center px-4 py-12 md:py-24 lg:py-32 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80 z-10" />
//         <div
//           className="absolute inset-0 bg-cover bg-center opacity-20"
//           style={{ backgroundImage: "url(/placeholder.svg?height=500&width=1200)" }}
//         />
//         <div className="relative z-20 space-y-6">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-orange-400 drop-shadow-lg">
//             Photo Gallery
//           </h1>
//           <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
//             Explore our visual journey through product photography, videography, farming practices, and production
//             processes.
//           </p>
//           <div className="flex justify-center space-x-4 p-4">
//           <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
//             <Link href="/product">View Products</Link>
//           </button>
//           <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
//             Learn More
//           </button>
//         </div>
//         </div>
//       </section>

//       {/* Category Filter (Client Component) */}
//       <section className="py-8 px-4 md:px-6 lg:px-8">
//         <CategoryFilter categories={categories} images={images} />
//       </section>
//     </div>
//   );
// }


import Link from "next/link";
import CategoryFilter from "./CategoryFilter";
import { ImageItem, Category } from "../../../types";

export default async function PhotoGallery({ 
  searchParams 
}: { 
  searchParams: Promise<{ page?: string }> 
}) {

  const resolvedSearchParams = await searchParams;
  
  let images: ImageItem[] = [];
  let categories: Category[] = [];
  let error: string | undefined;
  let totalPages: number = 1;
  let totalItems: number = 0;
  let currentPage: number = 1;
  let startIndex: number = 0;
  let endIndex: number = 0;

  try {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/image-gallery`);
    currentPage = parseInt(resolvedSearchParams.page || "1", 10);
    if (currentPage < 1) currentPage = 1;
    url.searchParams.append("page", currentPage.toString());
    url.searchParams.append("limit", "6");

    const imagesResponse = await fetch(url.toString(), { cache: "no-store" });
    if (!imagesResponse.ok) {
      throw new Error(`HTTP error! status: ${imagesResponse.status}`);
    }
    const imagesData: {
      success: boolean;
      data: ImageItem[];
      pagination: { totalPages: number; totalItems: number };
    } = await imagesResponse.json();
    if (imagesData.success) {
      images = imagesData.data;
      totalPages = imagesData.pagination.totalPages;
      totalItems = imagesData.pagination.totalItems;
      const itemsPerPage = 6; 
      startIndex = (currentPage - 1) * itemsPerPage;
      endIndex = Math.min(startIndex + images.length, totalItems);
    } else {
      error = "Failed to fetch images.";
    }
  } catch (u: unknown) {
    error = u instanceof Error ? u.message : "An unknown error occurred while fetching images.";
  }

 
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
            <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
              <Link href="/product">View Products</Link>
            </button>
            <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter (Client Component) */}
      <section className="py-8 px-4 md:px-6 lg:px-8">
        <CategoryFilter
          categories={categories}
          images={images}
          pagination={{
            totalPages,
            totalItems,
            currentPage,
            startIndex,
            endIndex,
          }}
        />
      </section>
    </div>
  );
}