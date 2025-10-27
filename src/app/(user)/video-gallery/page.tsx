import Link from "next/link";
import { VideoItem } from "../../../../types";

export default async function VideoGallery({ 
  searchParams 
}: { 
  searchParams: Promise<{ page?: string }> 
}) {
  
  const resolvedSearchParams = await searchParams;
  
  let videos: VideoItem[] = [];
  let error: string | undefined;
  let totalPages: number = 1;
  let currentPage: number = 1;

  try {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/video`);
    currentPage = parseInt(resolvedSearchParams.page || '1', 10);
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

  // Generate pagination page numbers dynamically
  const maxPageButtons = 5;
  const pageRange = Math.floor(maxPageButtons / 2);
  const startPage = Math.max(1, currentPage - pageRange);
  const endPage = Math.min(totalPages, startPage + maxPageButtons - 1);
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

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
              <div className="relative group overflow-hidden rounded-lg  cursor-pointer border border-gray-800 shadow-[0_2px_20px_rgba(110,110,110,0.5)] transition-all duration-300">
                <video
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-[101%]"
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
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-12">
            <Link
              href={`/video-gallery?${new URLSearchParams({
                page: (currentPage - 1).toString(),
              })}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-disabled={currentPage === 1}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>

            {pageNumbers.map((page) => (
              <Link
                key={page}
                href={`/video-gallery?${new URLSearchParams({
                  page: page.toString(),
                })}`}
                className={`w-12 h-12 flex items-center justify-center rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 ${currentPage === page
                  ? "bg-[#EAB308] text-black shadow-lg shadow-[#EAB308]/50"
                  : "bg-[#2D2D2D] text-white hover:bg-[#3D3D3D] shadow-md"}`}
              >
                {page}
              </Link>
            ))}

            <Link
              href={`/video-gallery?${new URLSearchParams({
                page: (currentPage + 1).toString(),
              })}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-disabled={currentPage === totalPages}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}