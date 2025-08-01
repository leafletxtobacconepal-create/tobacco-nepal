// import Link from "next/link";
// import { VideoItem } from "../../../../types";

// export default async function VideoGallery() {
//   let videos: VideoItem[] = [];
//   let error: string | undefined;

//   // Fetch videos
//   try {
//     const videosResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/video`, {
//   cache: 'no-store',
//       headers: {
//         accept: "application/json",
       
//       },
//     });
//     if (!videosResponse.ok) {
//       throw new Error(`HTTP error! status: ${videosResponse.status}`);
//     }
//     const videosData: { success: boolean; data: VideoItem[] } = await videosResponse.json();
//     if (videosData.success) {
//       videos = videosData.data;
//     } else {
//       error = "Failed to fetch videos.";
//     }
//   } catch (u: unknown) {
//     error = u instanceof Error ? u.message : "An unknown error occurred while fetching videos.";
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
//             Video Gallery
//           </h1>
//           <p className=" Così max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
//             Explore our collection of videos showcasing product highlights, behind-the-scenes production, and more.
//           </p>
//           <div className="flex justify-center space-x-4 p-4">
//             <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
//               <Link href="/product">View Products</Link>
//             </button>
//             <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
//               Learn More
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Video Grid */}
//       <section className="py-8 px-4 md:px-6 lg:px-8">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {videos.map((video) => (
//             <div key={video._id} className="relative group overflow-hidden rounded-lg shadow-lg">
//               <video
//                 className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
//                 src={video.video.secureUrl}
//                 controls
//                 muted
//                 poster="/placeholder.svg?height=360&width=640"
//               />
//               <div className="p-4 bg-gray-900">
//                 <h3 className="text-lg font-semibold text-orange-400">{video.title}</h3>
//                 <p className="text-sm text-gray-300">{video.description}</p>
               
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }



import Link from "next/link";
import { VideoItem } from "../../../../types";

export default async function VideoGallery({ searchParams }: { searchParams: { page?: string } }) {
  let videos: VideoItem[] = [];
  let error: string | undefined;
  let totalPages: number = 1;
  let currentPage: number = 1;

  try {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/video`);
    currentPage = parseInt(searchParams.page || '1', 10);
    if (currentPage < 1) currentPage = 1;
    url.searchParams.append('page', currentPage.toString());
    url.searchParams.append('limit', '6');

    const videosResponse = await fetch(url.toString(), {
      cache: "no-store",
      headers: {
        accept: "application/json",
      },
    });
    if (!videosResponse.ok) {
      throw new Error(`HTTP error! status: ${videosResponse.status}`);
    }
    const videosData: { success: boolean; data: VideoItem[]; pagination: { totalPages: number; totalItems: number } } = await videosResponse.json();
    if (videosData.success) {
      videos = videosData.data;
      totalPages = videosData.pagination.totalPages;
    } else {
      error = "Failed to fetch videos.";
    }
  } catch (u: unknown) {
    error = u instanceof Error ? u.message : "An unknown error occurred while fetching videos.";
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
            Video Gallery
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
            Explore our collection of videos showcasing product highlights, behind-the-scenes production, and more.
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

      {/* Video Grid */}
      <section className="py-8 px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Link key={video._id} href={`/video/${video._id}`} passHref>
              <div className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer">
                <video
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  src={video.video.secureUrl}
                  controls
                  muted
                  poster="/placeholder.svg?height=360&width=640"
                />
                <div className="p-4 bg-gray-900">
                  <h3 className="text-lg font-semibold text-orange-400">{video.title}</h3>
                  <p className="text-sm text-gray-300">{video.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
<div className="flex justify-center items-center mt-8 space-x-4 bg-black p-4">
  <button
    className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 disabled:opacity-50"
    disabled={currentPage === 1}
  >
    <Link href={`?page=${currentPage - 1}`}><span className="text-xl">←</span></Link>
  </button>
  <button
    className={`px-4 py-2 rounded-lg ${currentPage === 1 ? 'bg-yellow-400 text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
    disabled={currentPage === 1}
  >
    1
  </button>
  <button
    className={`px-4 py-2 rounded-lg ${currentPage === 2 ? 'bg-yellow-400 text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
    disabled={currentPage === totalPages}
  >
    2
  </button>
  <button
    className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 disabled:opacity-50"
    disabled={currentPage === totalPages}
  >
    <Link href={`?page=${currentPage + 1}`}><span className="text-xl">→</span></Link>
  </button>
</div>
      </section>
    </div>
  );
}
