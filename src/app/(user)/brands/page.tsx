


import Image from 'next/image';
import Link from 'next/link';
import { Brand } from '../../../../types';


type BrandsPageProps = {
  searchParams: Promise<{ page?: string }>;
};

async function fetchBrands(page: number): Promise<{
  data: Brand[];
  pagination: { totalPages: number; totalItems: number; currentPage: number; startIndex?: number; endIndex?: number };
}> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brands?page=${page}`, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch brands: ${response.status}`);
    }

    const data: {
      success: boolean;
      data: Brand[];
      pagination: { totalPages: number; totalItems: number; currentPage: number; startIndex?: number; endIndex?: number };
    } = await response.json();

    if (!data.success || !data.data) {
      throw new Error('No brand data available');
    }

    const itemsPerPage = data.data.length || 10;
    const startIndex = (data.pagination.currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, data.pagination.totalItems);

    return {
      data: data.data,
      pagination: {
        ...data.pagination,
        startIndex,
        endIndex,
      },
    };
  } catch (error) {
    console.error('Fetch brands error:', error);
    return {
      data: [],
      pagination: { totalPages: 1, totalItems: 0, currentPage: 1, startIndex: 0, endIndex: 0 },
    };
  }
}

export default async function BrandsPage({ searchParams }: BrandsPageProps) {
<<<<<<< HEAD
  const resolvedSearchParams = await searchParams;
  let currentPage = parseInt(resolvedSearchParams.page || '1', 10);

=======
  const resolvedSearchParams = await searchParams; 
  let currentPage = parseInt(resolvedSearchParams.page || '1', 10);
 
>>>>>>> front-end
  if (isNaN(currentPage) || currentPage < 1) currentPage = 1;

  const { data: brands, pagination } = await fetchBrands(currentPage);
  const { totalPages } = pagination;

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#D2863C]/5 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-[#EAB308] mb-6 font-['Poppins']">Brands</h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Have questions about our products or export services? Our team is here to help and ready to assist you.
          </p>
        </div>
      </section>

      {/* Brands Grid Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brands.length > 0 ? (
              brands.map((brand) => (
                <Link
                  href={`/brands/${brand._id}`}
                  key={brand._id}
                  className="group relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02] bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-600/50 h-80 block cursor-pointer"
                >
                  <div className="relative w-full h-3/4">
                    <Image
                      src={brand.brandImage.secure_url || '/placeholder.svg'}
                      alt={brand.title}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                  <div className="p-4 text-center h-1/4 flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 text-[#EAB308] text-sm rounded-full mb-2">
                      {brand.title}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center text-red-500 py-16">
                Error: Failed to fetch brands
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-12">
              <Link
                href={`/brands?${new URLSearchParams({
                  page: (currentPage - 1).toString(),
                })}`}
                className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
                aria-disabled={currentPage === 1}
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
                    href={`/brands?${new URLSearchParams({
                      page: pageNum.toString(),
                    })}`}
                    className={`w-12 h-12 flex items-center justify-center rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 ${currentPage === pageNum
                      ? "bg-[#EAB308] text-black shadow-lg shadow-[#EAB308]/50"
                      : "bg-[#2D2D2D] text-white hover:bg-[#3D3D3D] shadow-md"}`}
                  >
                    {pageNum}
                  </Link>
                );
              })}

              <Link
                href={`/brands?${new URLSearchParams({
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
        </div>
      </section>
    </div>
  );
}