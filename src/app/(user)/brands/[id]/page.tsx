"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Loader2 , ArrowLeft } from "lucide-react";
import { Brand } from "../../../../../types";
import Link from "next/link";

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
      <div className="min-h-screen bg-black">
       <Link
          href="/product"
          className="inline-flex items-center gap-2 text-[#EAB308] hover:text-[#F59E0B] transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back To Products
        </Link>
        <div className="flex items-center justify-center">
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-6 rounded-xl shadow-lg">
            <p className="text-lg font-medium">{error || "Brand not found"}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
   <div className="min-h-screen   bg-black mx-auto px-6 py-12">
      <div className="bg-black text-[#FF7700] p-4">
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 text-[#EAB308] hover:text-[#F59E0B] transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back To Brands
        </Link>
      </div>
      {/* Brand Image Section */}
      <section className="relative py-12 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={brand.brandImage.secure_url || "/placeholder.svg"}
              alt={brand.title}
              width={1200}
              height={600}
              className="object-cover w-full h-[400px] sm:h-[500px] rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Brand Details Section */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#FFCA28] mb-6">
            {brand.title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8">
            {brand.description || "No description available."}
          </p>

       
          
        </div>
      </section>
    </div>
  );
}