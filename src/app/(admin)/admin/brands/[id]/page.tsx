// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { Loader2 } from "lucide-react";
// import { Brand } from "../../../../../../types";
// import BrandForm from "../../../../../../components/admin/brands/BrandForm";

// interface EditBrandPageProps {
//   params: Promise<{ id: string }>;
// }

// export default function EditBrandPage({ params }: EditBrandPageProps) {
//   const [brand, setBrand] = useState<Brand | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const router = useRouter();

//   useEffect(() => {
//     async function loadBrand() {
//       const { id } = await params;
//       try {
//         const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//         if (!apiUrl) {
//           throw new Error("API URL is not defined");
//         }

//         const response = await fetch(`${apiUrl}/api/brands/${id}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           credentials: "include",
//           cache: "no-store",
//         });

//         if (response.status === 401) {
//           router.push("/login");
//           return;
//         }

//         if (!response.ok) {
//           throw new Error("Failed to fetch brand for editing.");
//         }

//         const data = await response.json();
//         setBrand(data.data as Brand);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Failed to load brand.");
//       } finally {
//         setIsLoading(false);
//       }
//     }
//     loadBrand();
//   }, [params, router]);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//       </div>
//     );
//   }

//   if (error || !brand) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
//           {error || "Brand not found"}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8">
//         <BrandForm initialBrand={brand} onCloseUrl="/admin/brands" isOpen={true} />
//       </div>
//     </div>
//   );
// }


// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { Loader2 } from "lucide-react";
// import { Brand } from "../../../../../../types";
// import BrandForm from "../../../../../../components/admin/brands/BrandForm";

// interface EditBrandPageProps {
//   params: Promise<{ id: string }>;
// }

// export default function EditBrandPage({ params }: EditBrandPageProps) {
//   const [brand, setBrand] = useState<Brand | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const router = useRouter();

//   useEffect(() => {
//     async function loadBrand() {
//       const { id } = await params;
//       try {
//         const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//         if (!apiUrl) {
//           throw new Error("API URL is not defined");
//         }

//         const response = await fetch(`${apiUrl}/api/brands/${id}`, {
//           method: "PUT", // Changed from PUT to GET to fetch brand data
//           headers: { "Content-Type": "application/json" },
//           credentials: "include",
//           cache: "no-store",
//         });

//         if (response.status === 401) {
//           router.push("/login");
//           return;
//         }

//         if (!response.ok) {
//           throw new Error("Failed to fetch brand for editing.");
//         }

//         const data = await response.json();
//         setBrand(data.data as Brand);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Failed to load brand.");
//       } finally {
//         setIsLoading(false);
//       }
//     }
//     loadBrand();
//   }, [params, router]);

//   if (isLoading) {
//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//         <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//       </div>
//     );
//   }

//   if (error || !brand) {
//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//         <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
//           {error || "Brand not found"}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
//         <BrandForm initialBrand={brand} onCloseUrl="/admin/brands" isOpen={true} />
//       </div>
//     </div>
//   );
// }


import React from 'react'

const AdminBrands = () => {
    return (
        <div>AdminBrands</div>
    )
}

export default AdminBrands
