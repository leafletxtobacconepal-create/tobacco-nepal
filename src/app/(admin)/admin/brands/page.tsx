"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Plus, Loader2, Pencil, ImageIcon, XCircle, Trash2 } from "lucide-react"
import BrandForm from "../../../../../components/admin/brands/BrandForm"

interface Brand {
  _id: string
  title: string
  brandImage: {
    public_id: string
    secure_url: string
  }
  createdAt: string
  updatedAt: string
}

export default function BrandsPage() {
  const router = useRouter()
  const [brands, setBrands] = useState<Brand[]>([])
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [editingBrand, setEditingBrand] = useState<Brand | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
  })

  const fetchData = useCallback(async () => {
  if (!isAuthenticated) return;
  setIsLoading(true);
  setError(null);
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) {
      throw new Error("API URL is not defined");
    }
    const response = await fetch(`${apiUrl}/api/brands`, {
      method: "GET",
      headers: getAuthHeaders(),
  cache: 'no-store' ,
      credentials: "include",
    });

    if (response.status === 401) {
      setIsAuthenticated(false);
      router.push("/login");
      throw new Error("Session expired. Please log in again.");
    }

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Brands API Error:", errorText);
      throw new Error(`Failed to fetch brands: ${response.statusText}`);
    }

    const data = await response.json();
    const brandsArray = Array.isArray(data.data) ? data.data : [];
    console.log("Raw brands data:", brandsArray); 
    const validBrands = brandsArray.filter(
      (item: unknown): item is Brand =>
        typeof item === "object" &&
        item !== null &&
        "_id" in item &&
        "title" in item &&
        "brandImage" in item &&
        typeof item.brandImage === "object" &&
        item.brandImage !== null &&
        "secure_url" in item.brandImage,
    );
    setBrands(validBrands);
  } catch (err: unknown) {
    console.error("Fetch Data Error:", err);
    setError(err instanceof Error ? err.message : "Failed to load brands. Please try again.");
    setBrands([]);
  } finally {
    setIsLoading(false);
  }
}, [isAuthenticated, router]);

  useEffect(() => {

    setIsAuthenticated(true)
    fetchData()
  }, [fetchData])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false)
        setEditingBrand(undefined)
        setError(null)
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  const handleSubmit = useCallback(
    async (formData: FormData) => {
      if (!isAuthenticated) {
        router.push("/login")
        return
      }
      setIsLoading(true)
      setError(null)
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL
        if (!apiUrl) {
          throw new Error("API URL is not defined")
        }

        const isEditing = !!editingBrand
        const url = isEditing ? `${apiUrl}/api/brands/${editingBrand?._id}` : `${apiUrl}/api/brands`
        const method = isEditing ? "PUT" : "POST"

        const response = await fetch(url, {
          method,
          body: formData,
          credentials: "include",
        })

        if (response.status === 401) {
          setIsAuthenticated(false)
          router.push("/login")
          throw new Error("Session expired. Please log in again.")
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          if (response.status === 400) {
            throw new Error(errorData.msg || "Invalid input provided.")
          } else if (response.status === 404) {
            throw new Error(errorData.msg || "Brand not found.")
          } else {
            throw new Error(
              errorData.msg || `Failed to ${isEditing ? "update" : "create"} brand: ${response.statusText}`,
            )
          }
        }

        await fetchData()
        setIsPopupOpen(false)
        setEditingBrand(undefined)
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : `Failed to ${editingBrand ? "update" : "save"} brand.`)
      } finally {
        setIsLoading(false)
      }
    },
    [fetchData, isAuthenticated, router, editingBrand],
  )

  const handleEdit = useCallback(
    (brand: Brand) => {
      if (!isAuthenticated) {
        router.push("/login")
        return
      }
      setEditingBrand(brand)
      setIsPopupOpen(true)
    },
    [isAuthenticated, router],
  )

  const handleDelete = useCallback(
    async (id: string) => {
      if (!isAuthenticated) {
        router.push("/login")
        return
      }
      if (!confirm("Are you sure you want to delete this brand? This action cannot be undone.")) {
        return
      }
      setIsLoading(true)
      setError(null)
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL
        if (!apiUrl) {
          throw new Error("API URL is not defined")
        }
        const response = await fetch(`${apiUrl}/api/brands/${id}`, {
          method: "DELETE",
          headers: getAuthHeaders(),
          credentials: "include",
        })

        if (response.status === 401) {
          setIsAuthenticated(false)
          router.push("/login")
          throw new Error("Session expired. Please log in again.")
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          if (response.status === 404) {
            throw new Error(errorData.msg || "Brand not found.")
          } else {
            throw new Error(errorData.msg || `Failed to delete brand: ${response.statusText}`)
          }
        }

        await fetchData()
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to delete brand.")
      } finally {
        setIsLoading(false)
      }
    },
    [fetchData, isAuthenticated, router],
  )

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Brand Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Manage your brand logos and details</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditingBrand(undefined)
                  setIsPopupOpen(true)
                  setError(null)
                }}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                disabled={isLoading}
                aria-label="Add new brand"
              >
                <Plus className="h-5 w-5" />
                Add New Brand
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-sm">
            <XCircle className="h-5 w-5 mr-3 flex-shrink-0" />
            <span className="font-medium">{error}</span>
          </div>
        )}
        {isLoading && (
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-lg">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Loading brands...</span>
            </div>
          </div>
        )}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Brand List</h2>
            <p className="text-gray-600 text-sm mt-1">Browse and manage all brands</p>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brands.length > 0
              ? brands.map((brand, index) => (
                  <div
  key={brand._id}
  className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-all duration-200 group"
  style={{ animationDelay: `${index * 50}ms` }}
>
  <div className="relative w-full h-48 bg-white flex items-center justify-center overflow-hidden">
    <Image
      src={brand.brandImage.secure_url}
      alt={brand.title || "Brand Image"}
      layout="fill"
      objectFit="contain"
    className="transition-transform duration-300 group-hover:scale-110 border-0"
    />
  </div>
                    <div className="p-4 space-y-2">
                      <p className="text-sm font-semibold text-gray-800 line-clamp-2">{brand.title}</p>
                      <div className="pt-2 flex gap-2">
                        <button
                          onClick={() => handleEdit(brand)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 rounded-lg bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isLoading}
                          title="Edit brand details"
                          aria-label="Edit brand details"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(brand._id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:text-red-800 rounded-lg bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isLoading}
                          title="Delete brand"
                          aria-label="Delete brand"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              : !isLoading && (
                  <div className="col-span-full text-center py-16">
                    <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">No brands found</h3>
                    <p className="text-gray-500 mb-6">Get started by adding your first brand.</p>
                    <button
                      onClick={() => {
                        setEditingBrand(undefined)
                        setIsPopupOpen(true)
                        setError(null)
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                    >
                      <Plus className="h-5 w-5" />
                      Add Your First Brand
                    </button>
                  </div>
                )}
          </div>
        </div>
      </div>
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
            <BrandForm
              isOpen={isPopupOpen}
              onClose={() => {
                setIsPopupOpen(false)
                setEditingBrand(undefined)
                setError(null)
              }}
              onSubmit={handleSubmit}
              initialBrand={editingBrand}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}
    </div>
  )
}


// import { redirect } from "next/navigation";
// import Image from "next/image";
// import { Plus, Pencil, ImageIcon, XCircle } from "lucide-react";
// import BrandForm from "../../../../../components/admin/brands/BrandForm";
// import DeleteButton from "../../../../../components/admin/brands/DeleteButton";
// import { Brand } from "../../../types";

// interface BrandsPageProps {
//   searchParams: { open?: string; editId?: string };
// }

// async function fetchBrands() {
//   const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//   if (!apiUrl) {
//     throw new Error("API URL is not defined");
//   }

//   const response = await fetch(`${apiUrl}/api/brands`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" },
//     credentials: "include",
//     cache: "no-store",
//   });

//   if (response.status === 401) {
//     redirect("/login");
//   }

//   if (!response.ok) {
//     const errorText = await response.text();
//     throw new Error(`Failed to fetch brands: ${errorText}`);
//   }

//   const data = await response.json();
//   const brandsArray = Array.isArray(data.data) ? data.data : [];
//   return brandsArray.filter(
//     (item: unknown): item is Brand =>
//       typeof item === "object" &&
//       item !== null &&
//       "_id" in item &&
//       "title" in item &&
//       "brandImage" in item &&
//       typeof item.brandImage === "object" &&
//       item.brandImage !== null &&
//       "secure_url" in item.brandImage
//   );
// }

// async function fetchBrandById(id: string) {
//   const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//   if (!apiUrl) {
//     throw new Error("API URL is not defined");
//   }

//   const response = await fetch(`${apiUrl}/api/brands/${id}`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" },
//     credentials: "include",
//     cache: "no-store",
//   });

//   if (response.status === 401) {
//     redirect("/login");
//   }

//   if (!response.ok) {
//     throw new Error("Failed to fetch brand for editing.");
//   }

//   const data = await response.json();
//   return data.data as Brand;
// }

// export const dynamic = "force-dynamic";

// export default async function BrandsPage({ searchParams }: BrandsPageProps) {
//   let brands: Brand[] = [];
//   let error: string | null = null;
//   let editingBrand: Brand | undefined;

//   try {
//     brands = await fetchBrands();

//     if (searchParams.editId) {
//       editingBrand = await fetchBrandById(searchParams.editId);
//     }
//   } catch (err) {
//     error = err instanceof Error ? err.message : "Failed to load brands.";
//     brands = [];
//   }

//   // Safely handle searchParams.open
//   const isPopupOpen = searchParams.open === "true" || false;

  
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       <div className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-6 py-8">
//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//             <div>
//               <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
//                 Brand Management
//               </h1>
//               <p className="text-gray-600 mt-2 text-lg">Manage your brand logos and details</p>
//             </div>
//             <div className="flex gap-4">
//               <a
//                 href="/admin/brands?open=true"
//                 className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
//                 aria-label="Add new brand"
//               >
//                 <Plus className="h-5 w-5" />
//                 Add New Brand
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-sm">
//             <XCircle className="h-5 w-5 mr-3 flex-shrink-0" />
//             <span className="font-medium">{error}</span>
//           </div>
//         )}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
//           <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
//             <h2 className="text-xl font-bold text-gray-900">Brand List</h2>
//             <p className="text-gray-600 text-sm mt-1">Browse and manage all brands</p>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {brands.length > 0 ? (
//               brands.map((brand, index) => (
//                 <div
//                   key={brand._id}
//                   className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-all duration-200 group"
//                   style={{ animationDelay: `${index * 50}ms` }}
//                 >
//                   <div className="relative w-full h-48 bg-white flex items-center justify-center overflow-hidden">
//                     <Image
//                       src={brand.brandImage.secure_url}
//                       alt={brand.title || "Brand Image"}
//                       fill
//                       style={{ objectFit: "contain" }}
//                       className="transition-transform duration-300 group-hover:scale-110 border-0"
//                     />
//                   </div>
//                   <div className="p-4 space-y-2">
//                     <p className="text-sm font-semibold text-gray-800 line-clamp-2">{brand.title}</p>
//                     <div className="pt-2 flex gap-2">
//                       <a
//                         href={`/admin/brands?open=true&editId=${brand._id}`}
//                         className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 rounded-lg bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
//                         title="Edit brand details"
//                         aria-label="Edit brand details"
//                       >
//                         <Pencil className="h-4 w-4" />
//                         Edit
//                       </a>
//                       <DeleteButton brandId={brand._id} />
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-span-full text-center py-16">
//                 <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                 <h3 className="text-xl font-semibold text-gray-600 mb-2">No brands found</h3>
//                 <p className="text-gray-500 mb-6">Get started by adding your first brand.</p>
//                 <a
//                   href="/admin/brands?open=true"
//                   className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
//                 >
//                   <Plus className="h-5 w-5" />
//                   Add Your First Brand
//                 </a>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//       {isPopupOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
//             <BrandForm
//               isOpen={isPopupOpen}
//               onCloseUrl="/admin/brands"
//               initialBrand={editingBrand}
//             />

            
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// import { redirect } from "next/navigation";
// import Image from "next/image";
// import { Plus, ImageIcon, Pencil, XCircle } from "lucide-react";
// import DeleteButton from "../../../../../components/admin/brands/DeleteButton";
// import BrandForm from "../../../../../components/admin/brands/BrandForm";
// import { Brand } from "../../../types";

// interface BrandsPageProps {
//   searchParams: Promise<{ open?: string }>;
// }

// async function fetchBrands() {
//   const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//   if (!apiUrl) {
//     throw new Error("API URL is not defined");
//   }

//   const response = await fetch(`${apiUrl}/api/brands`, {
//     method: "GET",
//     headers: { "Content-Type": "application/json" },
//     credentials: "include",
//     cache: "no-store",
//   });

//   if (response.status === 401) {
//     redirect("/login");
//   }

//   if (!response.ok) {
//     const errorText = await response.text();
//     throw new Error(`Failed to fetch brands: ${errorText}`);
//   }

//   const data = await response.json();
//   const brandsArray = Array.isArray(data.data) ? data.data : [];
//   return brandsArray.filter(
//     (item: unknown): item is Brand =>
//       typeof item === "object" &&
//       item !== null &&
//       "_id" in item &&
//       "title" in item &&
//       "brandImage" in item &&
//       typeof item.brandImage === "object" &&
//       item.brandImage !== null &&
//       "secure_url" in item.brandImage
//   );
// }

// export const dynamic = "force-dynamic";

// export default async function BrandsPage({ searchParams }: BrandsPageProps) {
//   let brands: Brand[] = [];
//   let error: string | null = null;

//   const resolvedSearchParams = await searchParams;

//   try {
//     brands = await fetchBrands();
//   } catch (err) {
//     error = err instanceof Error ? err.message : "Failed to load brands.";
//     brands = [];
//   }

//   const isPopupOpen = resolvedSearchParams.open === "true";

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       <div className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-6 py-8">
//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//             <div>
//               <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
//                 Brand Management
//               </h1>
//               <p className="text-gray-600 mt-2 text-lg">Manage your brand logos and details</p>
//             </div>
//             <div className="flex gap-4">
//               <a
//                 href="/admin/brands?open=true"
//                 className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
//                 aria-label="Add new brand"
//               >
//                 <Plus className="h-5 w-5" />
//                 Add New Brand
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-sm">
//             <XCircle className="h-5 w-5 mr-3 flex-shrink-0" />
//             <span className="font-medium">{error}</span>
//           </div>
//         )}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
//           <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
//             <h2 className="text-xl font-bold text-gray-900">Brand List</h2>
//             <p className="text-gray-600 text-sm mt-1">Browse and manage all brands</p>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {brands.length > 0 ? (
//               brands.map((brand, index) => (
//                 <div
//                   key={brand._id}
//                   className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-all duration-200 group"
//                   style={{ animationDelay: `${index * 50}ms` }}
//                 >
//                   <div className="relative w-full h-48 bg-white flex items-center justify-center overflow-hidden">
//                     <Image
//                       src={brand.brandImage.secure_url}
//                       alt={brand.title || "Brand Image"}
//                       fill
//                       style={{ objectFit: "contain" }}
//                       className="transition-transform duration-300 group-hover:scale-110 border-0"
//                     />
//                   </div>
//                   <div className="p-4 space-y-2">
//                     <p className="text-sm font-semibold text-gray-800 line-clamp-2">{brand.title}</p>
//                     <div className="pt-2 flex gap-2">
//                       <a
//                         href={`/admin/brands/${brand._id}`}
//                         className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 rounded-lg bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md"
//                         title="Edit brand details"
//                         aria-label="Edit brand details"
//                       >
//                         <Pencil className="h-4 w-4" />
//                         Edit
//                       </a>
//                       <DeleteButton brandId={brand._id} />
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="col-span-full text-center py-16">
//                 <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                 <h3 className="text-xl font-semibold text-gray-600 mb-2">No brands found</h3>
//                 <p className="text-gray-500 mb-6">Get started by adding your first brand.</p>
//                 <a
//                   href="/admin/brands?open=true"
//                   className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
//                 >
//                   <Plus className="h-5 w-5" />
//                   Add Your First Brand
//                 </a>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//       {isPopupOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
//             <BrandForm isOpen={isPopupOpen} onCloseUrl="/admin/brands" />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }