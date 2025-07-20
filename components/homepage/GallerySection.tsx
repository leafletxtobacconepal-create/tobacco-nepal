// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { ImageItem } from "../../types";


// export default function GallerySection() {
//   const [images, setImages] = useState<ImageItem[]>([]);
//   const [loadingImages, setLoadingImages] = useState(true);
//   const [errorImages, setErrorImages] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchImages = async () => {
//       try {
//         const response = await fetch((`${process.env.NEXT_PUBLIC_API_URL}/api/image-gallery/home/featured`), {
//           headers: {
//             accept: "application/json",
//           },
//         });
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const data: { success: boolean; data: ImageItem[] } = await response.json();
//         if (data.success) {
         
//           setImages(data.data.slice(0, 3));
//         } else {
//           setErrorImages("Failed to fetch images.");
//         }
//       } catch (e: unknown) {
//         setErrorImages(e instanceof Error ? e.message : "An unknown error occurred while fetching images.");
//       } finally {
//         setLoadingImages(false);
//       }
//     };

//     fetchImages();
//   }, []);

//   return (
//     <section className="w-full bg-black py-16">
//       <div className="max-w-7xl mx-auto px-4 text-center">
//         <h2 className="text-[#BE6B22] text-5xl font-bold mb-6">Gallery</h2>
//         <p className="text-[#EAB308] text-xl font-medium mb-8 max-w-3xl mx-auto">
//           Discover how we grow, process, and share our tobacco through short videos that highlight our story, people, and passion.
//         </p>
//         <div className="flex justify-between items-center my-4">
//           <div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">Photo Gallery</div>
//           <a href="/photogallery" className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300">
//             View All →
//           </a>
//         </div>
//         {loadingImages ? (
//           <div className="text-[#EBCB66] text-lg">Loading images...</div>
//         ) : errorImages ? (
//           <div className="text-red-500 text-lg">{errorImages}</div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {images.length > 0 ? (
//               images.map((item) => (
//                 <div key={item._id} className="relative w-full h-64 rounded-lg overflow-hidden">
//                   <Image
//                     src={item.image.secureUrl }
//                     alt={item.caption || "Gallery image"}
//                     fill
//                     className="object-cover"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4 opacity-0 hover:opacity-100 transition-opacity">
//                     <p className="text-white text-sm font-medium">{item.caption}</p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-span-full text-[#EBCB66] text-lg">No images available.</div>
//             )}
//           </div>
//         )}
//         <div className="flex justify-between items-center my-4">
//           <div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">Video Gallery</div>
//           <a href="#" className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300">
//             View All →
//           </a>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
//           <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
//           <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
//         </div>
//       </div>
//     </section>
//   );
// }