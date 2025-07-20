import Image from 'next/image';
import { Brand } from '../../../../types';

async function fetchBrands(): Promise<Brand[]> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brands`, {
      method: 'GET',
      headers: {
        accept: 'application/json',
      },
    next: { revalidate: 60 } ,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch brands: ${response.status}`);
    }

    const data: { success: boolean; data: Brand[] } = await response.json();

    if (!data.success || !data.data) {
      throw new Error('No brand data available');
    }

    return data.data;
  } catch (error) {
    console.error('Fetch brands error:', error);
    return [];
  }
}

export default async function BrandsPage() {
  const brands = await fetchBrands();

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
                <div
                  key={brand._id}
                  className="group relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02] bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-gray-600/50 h-80"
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
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-red-500 py-16">
                Error: Failed to fetch brands
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}