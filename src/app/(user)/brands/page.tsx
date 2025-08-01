import Image from 'next/image';
import Link from 'next/link';
import { Brand } from '../../../../types';

async function fetchBrands(page: number): Promise<{
  data: Brand[];
  pagination: { totalPages: number; totalItems: number; currentPage: number; startIndex?: number; endIndex?: number }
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
      pagination: { totalPages: number; totalItems: number; currentPage: number; startIndex?: number; endIndex?: number }
    } = await response.json();

    if (!data.success || !data.data) {
      throw new Error('No brand data available');
    }

    // Add startIndex and endIndex if not provided by the API
    const itemsPerPage = data.data.length || 10; // Use actual items returned or assume 10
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

export default async function BrandsPage({ searchParams }: { searchParams: { page?: string } }) {
  const currentPage = parseInt(searchParams.page || '1', 10);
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
        </div>
      </section>
    </div>
  );
}