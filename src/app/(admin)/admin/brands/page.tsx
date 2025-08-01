// "use client"
// import { useState, useEffect, useCallback } from "react"
// import { useRouter } from "next/navigation"
// import Image from "next/image"
// import { Plus, Loader2, Pencil, ImageIcon, XCircle, Trash2 } from "lucide-react"
// import BrandForm from "../../../../components/admin/brands/BrandForm"

// interface Brand {
//   _id: string
//   title: string
//   brandImage: {
//     public_id: string
//     secure_url: string
//   }
//   description: string
//   createdAt: string
//   updatedAt: string
// }

// export default function BrandsPage() {
//   const router = useRouter()
//   const [brands, setBrands] = useState<Brand[]>([])
//   const [isPopupOpen, setIsPopupOpen] = useState(false)
//   const [editingBrand, setEditingBrand] = useState<Brand | undefined>(undefined)
//   const [error, setError] = useState<string | null>(null)
//   const [isLoading, setIsLoading] = useState(true)
//   const [isAuthenticated, setIsAuthenticated] = useState(false)

//   const getAuthHeaders = () => ({
//     "Content-Type": "application/json",
//   })

//   const fetchData = useCallback(async () => {
//     if (!isAuthenticated) return
//     setIsLoading(true)
//     setError(null)
//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL
//       if (!apiUrl) {
//         throw new Error("API URL is not defined")
//       }
//       const response = await fetch(`${apiUrl}/api/brands`, {
//         method: "GET",
//         headers: getAuthHeaders(),
//         cache: 'no-store',
//         credentials: "include",
//       })

//       if (response.status === 401) {
//         setIsAuthenticated(false)
//         router.push("/login")
//         throw new Error("Session expired. Please log in again.")
//       }

//       if (!response.ok) {
//         const errorText = await response.text()
//         console.error("Brands API Error:", errorText)
//         throw new Error(`Failed to fetch brands: ${response.statusText}`)
//       }

//       const data = await response.json()
//       const brandsArray = Array.isArray(data.data) ? data.data : []
//       console.log("Raw brands data:", brandsArray)
//       const validBrands = brandsArray.filter(
//         (item: unknown): item is Brand =>
//           typeof item === "object" &&
//           item !== null &&
//           "_id" in item &&
//           "title" in item &&
//           "brandImage" in item &&
//           typeof item.brandImage === "object" &&
//           item.brandImage !== null &&
//           "secure_url" in item.brandImage &&
//           "description" in item
//       )
//       setBrands(validBrands)
//     } catch (err: unknown) {
//       console.error("Fetch Data Error:", err)
//       setError(err instanceof Error ? err.message : "Failed to load brands. Please try again.")
//       setBrands([])
//     } finally {
//       setIsLoading(false)
//     }
//   }, [isAuthenticated, router])

//   useEffect(() => {
//     setIsAuthenticated(true)
//     fetchData()
//   }, [fetchData])

//   useEffect(() => {
//     const handleEscape = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         setIsPopupOpen(false)
//         setEditingBrand(undefined)
//         setError(null)
//       }
//     }
//     window.addEventListener("keydown", handleEscape)
//     return () => window.removeEventListener("keydown", handleEscape)
//   }, [])

//   const handleSubmit = useCallback(
//     async (formData: FormData) => {
//       if (!isAuthenticated) {
//         router.push("/login")
//         return
//       }
//       setIsLoading(true)
//       setError(null)
//       try {
//         const apiUrl = process.env.NEXT_PUBLIC_API_URL
//         if (!apiUrl) {
//           throw new Error("API URL is not defined")
//         }

//         const isEditing = !!editingBrand
//         const url = isEditing ? `${apiUrl}/api/brands/${editingBrand?._id}` : `${apiUrl}/api/brands`
//         const method = isEditing ? "PUT" : "POST"

//         const response = await fetch(url, {
//           method,
//           body: formData,
//           credentials: "include",
//         })

//         if (response.status === 401) {
//           setIsAuthenticated(false)
//           router.push("/login")
//           throw new Error("Session expired. Please log in again.")
//         }

//         if (!response.ok) {
//           const errorData = await response.json().catch(() => ({}))
//           if (response.status === 400) {
//             throw new Error(errorData.msg || "Invalid input provided.")
//           } else if (response.status === 404) {
//             throw new Error(errorData.msg || "Brand not found.")
//           } else {
//             throw new Error(
//               errorData.msg || `Failed to ${isEditing ? "update" : "create"} brand: ${response.statusText}`,
//             )
//           }
//         }

//         await fetchData()
//         setIsPopupOpen(false)
//         setEditingBrand(undefined)
//       } catch (err: unknown) {
//         setError(err instanceof Error ? err.message : `Failed to ${editingBrand ? "update" : "save"} brand.`)
//       } finally {
//         setIsLoading(false)
//       }
//     },
//     [fetchData, isAuthenticated, router, editingBrand],
//   )

//   const handleEdit = useCallback(
//     (brand: Brand) => {
//       if (!isAuthenticated) {
//         router.push("/login")
//         return
//       }
//       setEditingBrand(brand)
//       setIsPopupOpen(true)
//     },
//     [isAuthenticated, router],
//   )

//   const handleDelete = useCallback(
//     async (id: string) => {
//       if (!isAuthenticated) {
//         router.push("/login")
//         return
//       }
//       if (!confirm("Are you sure you want to delete this brand? This action cannot be undone.")) {
//         return
//       }
//       setIsLoading(true)
//       setError(null)
//       try {
//         const apiUrl = process.env.NEXT_PUBLIC_API_URL
//         if (!apiUrl) {
//           throw new Error("API URL is not defined")
//         }
//         const response = await fetch(`${apiUrl}/api/brands/${id}`, {
//           method: "DELETE",
//           headers: getAuthHeaders(),
//           credentials: "include",
//         })

//         if (response.status === 401) {
//           setIsAuthenticated(false)
//           router.push("/login")
//           throw new Error("Session expired. Please log in again.")
//         }

//         if (!response.ok) {
//           const errorData = await response.json().catch(() => ({}))
//           if (response.status === 404) {
//             throw new Error(errorData.msg || "Brand not found.")
//           } else {
//             throw new Error(errorData.msg || `Failed to delete brand: ${response.statusText}`)
//           }
//         }

//         await fetchData()
//       } catch (err: unknown) {
//         setError(err instanceof Error ? err.message : "Failed to delete brand.")
//       } finally {
//         setIsLoading(false)
//       }
//     },
//     [fetchData, isAuthenticated, router],
//   )

//   if (!isAuthenticated) {
//     return null
//   }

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
//               <button
//                 onClick={() => {
//                   setEditingBrand(undefined)
//                   setIsPopupOpen(true)
//                   setError(null)
//                 }}
//                 className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
//                 disabled={isLoading}
//                 aria-label="Add new brand"
//               >
//                 <Plus className="h-5 w-5" />
//                 Add New Brand
//               </button>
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
//         {isLoading && (
//           <div className="flex justify-center mb-6">
//             <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-lg">
//               <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
//               <span className="text-gray-700 font-medium">Loading brands...</span>
//             </div>
//           </div>
//         )}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
//           <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
//             <h2 className="text-xl font-bold text-gray-900">Brand List</h2>
//             <p className="text-gray-600 text-sm mt-1">Browse and manage all brands</p>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {brands.length > 0
//               ? brands.map((brand, index) => (
//                   <div
//                     key={brand._id}
//                     className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-all duration-200 group"
//                     style={{ animationDelay: `${index * 50}ms` }}
//                   >
//                     <div className="relative w-full h-48 bg-white flex items-center justify-center overflow-hidden">
//                       <Image
//                         src={brand.brandImage.secure_url}
//                         alt={brand.title || "Brand Image"}
//                         layout="fill"
//                         objectFit="contain"
//                         className="transition-transform duration-300 group-hover:scale-110 border-0"
//                       />
//                     </div>
//                     <div className="p-4 space-y-2">
//                       <p className="text-sm font-semibold text-gray-800 line-clamp-2">{brand.title}</p>
//                       <p className="text-xs text-gray-600 line-clamp-3">{brand.description}</p>
//                       <div className="pt-2 flex gap-2">
//                         <button
//                           onClick={() => handleEdit(brand)}
//                           className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 rounded-lg bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//                           disabled={isLoading}
//                           title="Edit brand details"
//                           aria-label="Edit brand details"
//                         >
//                           <Pencil className="h-4 w-4" />
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => handleDelete(brand._id)}
//                           className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:text-red-800 rounded-lg bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//                           disabled={isLoading}
//                           title="Delete brand"
//                           aria-label="Delete brand"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                           Delete
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               : !isLoading && (
//                   <div className="col-span-full text-center py-16">
//                     <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
//                     <h3 className="text-xl font-semibold text-gray-600 mb-2">No brands found</h3>
//                     <p className="text-gray-500 mb-6">Get started by adding your first brand.</p>
//                     <button
//                       onClick={() => {
//                         setEditingBrand(undefined)
//                         setIsPopupOpen(true)
//                         setError(null)
//                       }}
//                       className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
//                     >
//                       <Plus className="h-5 w-5" />
//                       Add Your First Brand
//                     </button>
//                   </div>
//                 )}
//           </div>
//         </div>
//       </div>
//       {isPopupOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
//             <BrandForm
//               isOpen={isPopupOpen}
//               onClose={() => {
//                 setIsPopupOpen(false)
//                 setEditingBrand(undefined)
//                 setError(null)
//               }}
//               onSubmit={handleSubmit}
//               initialBrand={editingBrand}
//               isLoading={isLoading}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }


"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus, Loader2, Pencil, ImageIcon, ChevronLeft, Trash2, ChevronRight } from "lucide-react";
import BrandForm from "../../../../components/admin/brands/BrandForm";
import DeleteConfirmModal from "../../../../components/admin/brands/deleteconfrimmodal";

interface Brand {
  _id: string;
  title: string;
  brandImage: {
    public_id: string;
    secure_url: string;
  };
  description: string;
  createdAt: string;
  updatedAt: string;
}

export default function BrandsPage() {
  const router = useRouter();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalBrands, setTotalBrands] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
  });

  const fetchData = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL is not defined");
      }
      const response = await fetch(`${apiUrl}/api/brands?page=${page}&limit=${limit}`, {
        method: "GET",
        headers: getAuthHeaders(),
        cache: "no-store",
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
      if (!data.success) {
        throw new Error("API response indicated failure");
      }
      const brandsArray = Array.isArray(data.data) ? data.data : [];
      const validBrands = brandsArray.filter(
        (item: unknown): item is Brand =>
          typeof item === "object" &&
          item !== null &&
          "_id" in item &&
          "title" in item &&
          "brandImage" in item &&
          typeof item.brandImage === "object" &&
          item.brandImage !== null &&
          "secure_url" in item.brandImage &&
          "description" in item
      );
      setBrands(validBrands);
      setTotalBrands(data.pagination?.totalItems || 0);
      setTotalPages(data.pagination?.totalPages || 1);
      // Ensure current page is valid
      const currentPage = data.pagination?.currentPage ?? page;
      if (currentPage !== page) {
        setPage(currentPage);
      }
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load brands. Please try again.");
      setBrands([]);
      setTotalBrands(0);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, router, page, limit]);

  useEffect(() => {
    setIsAuthenticated(true);
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false);
        setEditingBrand(undefined);
        setError(null);
        setDeleteConfirmId(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSubmit = useCallback(
    async (formData: FormData) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          throw new Error("API URL is not defined");
        }
        const isEditing = !!editingBrand;
        const url = isEditing ? `${apiUrl}/api/brands/${editingBrand?._id}` : `${apiUrl}/api/brands`;
        const method = isEditing ? "PUT" : "POST";

        const response = await fetch(url, {
          method,
          body: formData,
          credentials: "include",
        });

        if (response.status === 401) {
          setIsAuthenticated(false);
          router.push("/login");
          throw new Error("Session expired. Please log in again.");
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          if (response.status === 400) {
            throw new Error(errorData.msg || "Invalid input provided.");
          } else if (response.status === 404) {
            throw new Error(errorData.msg || "Brand not found.");
          } else {
            throw new Error(
              errorData.msg || `Failed to ${isEditing ? "update" : "create"} brand: ${response.statusText}`
            );
          }
        }

        await fetchData();
        setIsPopupOpen(false);
        setEditingBrand(undefined);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : `Failed to ${editingBrand ? "update" : "save"} brand.`);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router, editingBrand]
  );

  const handleEdit = useCallback(
    (brand: Brand) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setEditingBrand(brand);
      setIsPopupOpen(true);
    },
    [isAuthenticated, router]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          throw new Error("API URL is not defined");
        }
        const response = await fetch(`${apiUrl}/api/brands/${id}`, {
          method: "DELETE",
          headers: getAuthHeaders(),
          credentials: "include",
        });

        if (response.status === 401) {
          setIsAuthenticated(false);
          router.push("/login");
          throw new Error("Session expired. Please log in again.");
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          if (response.status === 404) {
            throw new Error(errorData.msg || "Brand not found.");
          } else {
            throw new Error(errorData.msg || `Failed to delete brand: ${response.statusText}`);
          }
        }

        // Reset to page 1 if the current page becomes empty after deletion
        if (brands.length === 1 && page > 1) {
          setPage(1);
        } else {
          await fetchData();
        }
        setDeleteConfirmId(null);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to delete brand.");
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router, brands, page]
  );

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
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
                  setEditingBrand(undefined);
                  setIsPopupOpen(true);
                  setError(null);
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
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-sm">
            <svg
              className="h-5 w-5 mr-3 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-lg">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Loading brands...</span>
            </div>
          </div>
        )}

        {/* Brands Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden min-h-[400px]">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Brand List</h2>
            <p className="text-gray-600 text-sm mt-1">Browse and manage all brands</p>
          </div>
          <div className="overflow-auto max-h-[700px]">
            <table className="w-full" role="grid" aria-label="Brand list table">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[100px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Brand Image
                  </th>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[150px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Title
                  </th>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[200px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Description
                  </th>
                  <th
                    className="p-2 text-center text-sm font-semibold text-gray-700 min-w-[120px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100" role="rowgroup">
                {brands.map((brand, index) => (
                  <tr
                    key={brand._id}
                    className="hover:bg-blue-50/50 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                    role="row"
                  >
                    <td className="p-2" role="cell">
                      <div className="relative">
                        {brand.brandImage?.secure_url ? (
                          <Image
                            src={brand.brandImage.secure_url}
                            alt={brand.title || "Brand Image"}
                            width={80}
                            height={60}
                            className="rounded-xl object-contain w-[80px] h-[60px] shadow-md border-2 border-gray-100 group-hover:border-blue-200 transition-all duration-200"
                          />
                        ) : (
                          <div className="h-[60px] w-[80px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-500 text-xs font-medium shadow-md">
                            No Image
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-2" role="cell">
                      <h3 className="font-semibold text-gray-900 text-base leading-tight">{brand.title}</h3>
                    </td>
                    <td className="p-2" role="cell">
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 max-w-[200px]">
                        {brand.description}
                      </p>
                    </td>
                    <td className="p-2 text-center" role="cell">
                      <div className="flex gap-1 justify-center items-center">
                        <button
                          onClick={() => handleEdit(brand)}
                          className="p-1 text-blue-600 hover:text-blue-800 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
                          disabled={isLoading}
                          title="Edit brand"
                          aria-label={`Edit ${brand.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(brand._id)}
                          className="p-1 text-red-600 hover:text-red-800 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
                          disabled={isLoading}
                          title="Delete brand"
                          aria-label={`Delete ${brand.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {brands.length === 0 && !isLoading && (
              <div className="text-center py-16 bg-white">
                <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No brands found</h3>
                <p className="text-gray-500 mb-6">Get started by adding your first brand to the list.</p>
                <button
                  onClick={() => {
                    setEditingBrand(undefined);
                    setIsPopupOpen(true);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                >
                  <Plus className="h-5 w-5" />
                  Add Your First Brand
                </button>
              </div>
            )}
          </div>
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <span className="text-sm text-gray-700">
                  Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalBrands)} of {totalBrands} brands
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">Brands per page:</span>
                  <select
                    value={limit}
                    onChange={(e) => handleLimitChange(Number(e.target.value))}
                    className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  >
                    <option value={5}>5</option>
                    <option value={7}>7</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1 || isLoading}
                  className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <span className="text-sm text-gray-700">Page {page} of {totalPages}</span>
                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages || isLoading}
                  className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200"
                  aria-label="Next page"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 ${
          isPopupOpen ? "" : "hidden"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
          <BrandForm
            isOpen={isPopupOpen}
            onClose={() => {
              setIsPopupOpen(false);
              setEditingBrand(undefined);
              setError(null);
            }}
            onSubmit={handleSubmit}
            initialBrand={editingBrand}
            isLoading={isLoading}
          />
        </div>
      </div>
      <DeleteConfirmModal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={() => deleteConfirmId && handleDelete(deleteConfirmId)}
        isLoading={isLoading}
      />
    </div>
  );
}
