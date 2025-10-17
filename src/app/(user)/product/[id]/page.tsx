

import Link from "next/link";
import { ArrowLeft, MessageCircle, ExternalLink } from "lucide-react";
import { Product } from "@/app/types";
import ProductMultipleImage from "../../../../components/product/ProductMultipleImage";
import ProductCard from "../../../../components/product/ProductCard";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>; 
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {

  const { id: productId } = await params;

  let product: Product | null = null;
  let similarProducts: Product[] = [];
  let error: string | null = null;

  try {
  
    const productResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/${productId}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
   cache: 'no-store',
      
    });

    if (!productResponse.ok) {
      throw new Error(`Failed to fetch product: ${productResponse.statusText}`);
    }

    const productData = await productResponse.json();
    product = Array.isArray(productData) ? productData[0] : productData.data || productData;

    // Fetch similar products (same category)
    if (product?.category) {
      const similarResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/product/category/filter?categoryId=${product.category}&limit=4`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
next: { revalidate: 60 } ,
        }
      );

      if (similarResponse.ok) {
        const similarData = await similarResponse.json();
        console.log("similar",similarData)
        const similarArray = Array.isArray(similarData) ? similarData : similarData.data || similarData.products || [];
        similarProducts = similarArray
          .filter((p: Product) => p._id !== productId)
          .slice(0, 4)
          .map((p: Product) => ({
            _id: p._id,
            name: p.name,
            description: p.description,
            flavorProfile: p.flavorProfile || "",
            tobaccoContent: p.tobaccoContent || 0,
            packType: p.packType || "",
            isFeatured: p.isFeatured || false,
            category: p.category || "",
            brand: p.brand || "",
            images: p.images || [],
            createdAt: p.createdAt || "",
          }));
      }
    }
  } catch (err) {
    error = err instanceof Error ? err.message : "Something went wrong";
    product = null;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#121212]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-red-400 mb-4">Product Not Found</h2>
            <p className="text-gray-400 mb-6">{error || "The product you're looking for doesn't exist."}</p>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#EAB308] text-black rounded-lg hover:bg-[#F59E0B] transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back Button */}
        <Link
          href="/product"
          className="inline-flex items-center gap-2 text-[#EAB308] hover:text-[#F59E0B] transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back To Products
        </Link>

        {/* Product Detail */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Product Image Gallery */}
          <ProductMultipleImage product={product} />

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-[#AF5600] mb-4 font-['Poppins']">{product.name}</h1>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-[#C28957]">Description</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{product.description}</p>
              </div>
            </div>

            {/* Specifications */}
              <div className="space-y-6">
              <h3 className="text-xl font-semibold text-[#C28957] border-b border-[#EAB308]/30 pb-2">Specifications</h3>
              <div className="bg-black rounded-lg p-6 border border-[#EAB308]/20 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                <div className="space-y-4">
                  {product.flavorProfile && (
                    <div className="flex flex-col">
                      <span className="text-gray-400 text-sm font-medium">Flavor Profile:</span>
                      <p className="text-white text-base">{product.flavorProfile}</p>
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-gray-400 text-sm font-medium">Tobacco Content:</span>
                    <p className="text-white text-base">{product.tobaccoContent}%</p>
                  </div>
                  {product.brand && (
                    <div className="flex flex-col">
                      <span className="text-gray-400 text-sm font-medium">Brand:</span>
                      <p className="text-white text-base">{product.brand}</p>
                    </div>
                  )}
                  {product.packType && (
                    <div className="flex flex-col">
                      <span className="text-gray-400 text-sm font-medium">Pack Type:</span>
                      <p className="text-white text-base">{product.packType}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Learn More Button */}
            <div className="pt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-[#EAB308] text-[#EAB308] rounded-lg hover:bg-[#EAB308] hover:text-black transition-all duration-300 font-medium text-lg group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-bold text-[#EAB308] font-['Poppins']">Similar Products</h2>
                <div className="w-8 h-8 bg-[#EAB308] rounded-full flex items-center justify-center">
                  <ExternalLink className="w-4 h-4 text-black" />
                </div>
              </div>
              <Link
                href={`/product?category=${product.category}`}
                className="text-[#D2863C] hover:text-[#EAB308] transition-colors font-medium"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map((similarProduct) => (
                <ProductCard key={similarProduct._id} product={similarProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}