"use client"
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import { Brand } from "../../../../../types";

async function fetchBrand(id: string): Promise<Brand | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/brands/${id}`, {
      method: "GET",
      headers: {
        accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch brand: ${response.status}`);
    }

    const data: { success: boolean; data: Brand } = await response.json();

    if (!data.success || !data.data) {
      throw new Error("No brand data available");
    }

    return data.data;
  } catch (error) {
    console.error("Fetch brand error:", error);
    return null;
  }
}

export default function BrandPage() {
  const router = useRouter();
  const { id } = useParams();
  const [brand, setBrand] = useState<Brand | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || typeof id !== "string") {
      setError("Invalid brand ID");
      setIsLoading(false);
      return;
    }

    const loadBrand = async () => {
      setIsLoading(true);
      setError(null);
      const fetchedBrand = await fetchBrand(id);
      if (fetchedBrand) {
        setBrand(fetchedBrand);
      } else {
        setError("Failed to load brand details");
      }
      setIsLoading(false);
    };

    loadBrand();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex items-center gap-3 px-6 py-3 bg-gray-900/80 rounded-full shadow-lg">
          <Loader2 className="h-6 w-6 animate-spin text-[#EAB308]" />
          <span className="text-gray-300 font-medium">Loading brand...</span>
        </div>
      </div>
    );
  }

  if (error || !brand) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-6 rounded-xl shadow-lg">
          <p className="text-lg font-medium">{error || "Brand not found"}</p>
          <button
            onClick={() => router.push("/brands")}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#EAB308] text-black rounded-full hover:bg-[#D2863C] transition-all duration-300 font-semibold"
          >
            Back to Brands
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Brand Image Section */}
      <section className="relative pt-16 pb-8 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-80 h-80 bg-[#EAB308]/10 rounded-full blur-3xl"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D2863C]/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src={brand.brandImage.secure_url || "/placeholder.svg"}
              alt={brand.title}
              width={1200}
              height={600}
              className="object-cover w-full h-[300px] sm:h-[400px] md:h-[500px] transition-transform duration-500 group-hover:scale-105 rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Brand Details Section */}
      <section className="py-12 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#EAB308] mb-6 font-['Poppins'] animate-fade-in">
            {brand.title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed font-['Inter'] mb-8">
            {brand.description}
          </p>
          {/* <button
            onClick={() => router.push("/brands")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#EAB308] text-black rounded-full hover:bg-[#D2863C] transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Back to Brands
          </button> */}
        </div>
      </section>

    
     
    </div>
  );
}