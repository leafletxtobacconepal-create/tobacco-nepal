// "use client";
// import { useState, useEffect } from "react";
// import { Plus, Loader2, Pencil, Trash2 } from "lucide-react";
// import Image from "next/image";
// import ProductForm from "./productfrom";
// import DeleteConfirmModal from "./deleteconfrimmodal";
// import { Product, Category } from "./types";

// export default function ProductPage() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [isPopupOpen, setIsPopupOpen] = useState(false);
//   const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
//   const [error, setError] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

//   useEffect(() => {
//     const handleEscape = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         setIsPopupOpen(false);
//         setEditingProduct(undefined);
//         setDeleteConfirmId(null);
//       }
//     };
//     window.addEventListener("keydown", handleEscape);
//     return () => window.removeEventListener("keydown", handleEscape);
//   }, []);

//   useEffect(() => {
//     const fetchData = async () => {
//       setIsLoading(true);
//       try {
//         const productResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product`);
//         if (!productResponse.ok) {
//           const errorData = await productResponse.json().catch(() => ({}));
//           console.error("Product Fetch Error:", productResponse.statusText, errorData);
//           throw new Error(`Failed to fetch products: ${productResponse.statusText}`);
//         }
//         const productData = await productResponse.json();
//         const adjustedProducts = Array.isArray(productData)
//           ? productData.map((p: Product) => ({
//               ...p,
//               images: p.images && p.images.length > 0 ? p.images : ["/images/fallback.jpg"],
//             }))
//           : [];
//         setProducts(adjustedProducts);

//         const categoryResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`);
//         if (!categoryResponse.ok) throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`);
//         const categoryData = await categoryResponse.json();
//         const categoriesArray = Array.isArray(categoryData)
//           ? categoryData
//           : Array.isArray(categoryData.data)
//           ? categoryData.data
//           : [];
//         if (!Array.isArray(categoriesArray)) {
//           throw new Error("Invalid categories data format");
//         }
//         const validCategories = categoriesArray.filter(
//           (cat): cat is Category => typeof cat === "object" && "_id" in cat && "categoryName" in cat
//         );
//         setCategories(validCategories);
//       } catch (err: unknown) {
//         console.error("Fetch Error:", err);
//         setError(err instanceof Error ? err.message : "Failed to load data. Please try again.");
//         setCategories([]);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

// const handleSubmit = async (product: Product) => {
//   setIsLoading(true);
//   const tempId = `temp-${Date.now()}`; // Temporary ID for optimistic update
//   const optimisticProduct = { ...product, _id: tempId, images: product.images || ["/images/fallback.jpg"] };

//   // Optimistically update the UI
//   if (!editingProduct) {
//     setProducts([...products, optimisticProduct]);
//   }

//   try {
//     const url = editingProduct
//       ? `${process.env.NEXT_PUBLIC_API_URL}/api/product/${editingProduct._id}`
//       : `${process.env.NEXT_PUBLIC_API_URL}/api/product`;
//     const method = editingProduct ? "PATCH" : "POST";
//     const response = await fetch(url, {
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         name: product.name,
//         description: product.description,
//         flavorProfile: product.flavorProfile || "",
//         tobaccoContent: product.tobaccoContent,
//         packType: product.packType,
//         stock: product.stock,
//         isFeatured: product.isFeatured,
//         category: product.category,
//         brand: product.brand || "",
//         images: product.images || [],
//       }),
//     });

//     if (!response.ok) {
//       const errorData = await response.json().catch(() => ({}));
//       throw new Error(errorData.message || `Failed to ${editingProduct ? "update" : "save"} product.`);
//     }

//     const data = await response.json();
//     if (editingProduct) {
//       setProducts(products.map((p) => (p._id === data._id ? data : p)));
//     } else {
//       // Replace the optimistic product with the real one
//       setProducts(products.map((p) => (p._id === tempId ? data : p)));
//     }
//   } catch (err: unknown) {
//     // Revert optimistic update on failure
//     if (!editingProduct) {
//       setProducts(products.filter((p) => p._id !== tempId));
//     }
//     const errorMessage = err instanceof Error ? err.message : `Failed to ${editingProduct ? "update" : "save"} product.`;
//     setError(errorMessage);
//     console.error("Submission error:", errorMessage);
//     throw new Error(errorMessage);
//   } finally {
//     setIsLoading(false);
//   }
// };

//   const handleDelete = async (id: string) => {
//     setIsLoading(true);
//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/${id}`, {
//         method: "DELETE",
//       });
//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}));
//         throw new Error(errorData.message || "Failed to delete product.");
//       }
//       setProducts(products.filter((product) => product._id !== id));
//       setDeleteConfirmId(null);
//     } catch (err: unknown) {
//       const errorMessage = err instanceof Error ? err.message : "Failed to delete product.";
//       setError(errorMessage);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEdit = (product: Product) => {
//     setEditingProduct(product);
//     setIsPopupOpen(true);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-center mb-8">
//           <h1 className="text-3xl font-semibold text-gray-800">Product Dashboard</h1>
//           <button
//             onClick={() => {
//               setEditingProduct(undefined);
//               setIsPopupOpen(true);
//             }}
//             className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200"
//             disabled={isLoading}
//             aria-label="Add new product"
//           >
//             <Plus className="h-5 w-5" /> Add Product
//           </button>
//         </div>

//         {error && (
//           <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-4 flex items-center shadow-sm">
//             <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//             {error}
//           </div>
//         )}

//         {isLoading && (
//           <div className="flex justify-center mb-4">
//             <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
//           </div>
//         )}

//         <div className="bg-white rounded-lg shadow-md overflow-hidden">
//           <div className="overflow-x-auto max-h-[65vh] scroll-smooth">
//             <table className="w-full text-left">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[80px]">Image</th>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[150px]">Product Name</th>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[120px]">Flavor Profile</th>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[100px]">Tobacco Content</th>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[100px]">Pack Type</th>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[80px]">Stock</th>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[80px]">Featured</th>
//                   <th className="p-3 text-sm font-medium text-gray-600 min-w-[120px]">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {products.map((product) => (
//                   <tr key={product._id} className="hover:bg-gray-50 transition-colors duration-200">
//                     <td className="p-3">
//                       {product.images && product.images.length > 0 ? (
//                         <Image
//                           src={product.images[0]}
//                           alt={product.name}
//                           width={40}
//                           height={40}
//                           className="rounded-md object-cover"
//                           unoptimized
//                         />
//                       ) : (
//                         <div className="h-10 w-10 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-xs">
//                           No Image
//                         </div>
//                       )}
//                     </td>
//                     <td className="p-3 text-gray-700">{product.name}</td>
//                     <td className="p-3 text-gray-600">{product.flavorProfile || "N/A"}</td>
//                     <td className="p-3 text-gray-600">{product.tobaccoContent}%</td>
//                     <td className="p-3 text-gray-600">{product.packType}</td>
//                     <td className="p-3 text-gray-600">{product.stock}</td>
//                     <td className="p-3">
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs ${
//                           product.isFeatured ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
//                         }`}
//                       >
//                         {product.isFeatured ? "Yes" : "No"}
//                       </span>
//                     </td>
//                     <td className="p-3 flex flex-row items-center gap-2 flex-nowrap mt-5">
//                       <button
//                         onClick={() => handleEdit(product)}
//                         className="p-1.5 text-blue-600 hover:text-blue-800 rounded-full bg-blue-100 hover:bg-blue-200 transition-all duration-200"
//                         disabled={isLoading}
//                         title="Edit product"
//                         aria-label={`Edit ${product.name}`}
//                       >
//                         <Pencil className="h-4 w-4" />
//                       </button>
//                       <button
//                         onClick={() => setDeleteConfirmId(product._id)}
//                         className="p-1.5 text-red-600 hover:text-red-800 rounded-full bg-red-100 hover:bg-red-200 transition-all duration-200"
//                         disabled={isLoading}
//                         title="Delete product"
//                         aria-label={`Delete ${product.name}`}
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <ProductForm
//           isOpen={isPopupOpen}
//           onClose={() => {
//             setIsPopupOpen(false);
//             setEditingProduct(undefined);
//           }}
//           onSubmit={handleSubmit}
//           initialProduct={editingProduct}
//           categories={categories}
//           isLoading={isLoading}
//         />

//         <DeleteConfirmModal
//           isOpen={deleteConfirmId !== null}
//           onClose={() => setDeleteConfirmId(null)}
//           onConfirm={() => deleteConfirmId && handleDelete(deleteConfirmId)}
//           isLoading={isLoading}
//         />
//       </div>
//     </div>
//   );
// }

"use client";
import { useState, useEffect, useCallback } from "react";
import { Plus, Loader2, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import ProductForm from "./productfrom";
import DeleteConfirmModal from "./deleteconfrimmodal";
import { Product, Category } from "./types";

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
 const [isLoading, setIsLoading] = useState(products.length === 0);

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product`, { cache: "no-store" }),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, { cache: "no-store" }),
      ]);

      if (!productResponse.ok) throw new Error(`Failed to fetch products: ${productResponse.statusText}`);
      if (!categoryResponse.ok) throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`);

      const [productData, categoryData] = await Promise.all([productResponse.json(), categoryResponse.json()]);

      const adjustedProducts = Array.isArray(productData)
        ? productData
            .filter((p: Product) => p._id) // Ensure _id exists
            .map((p: Product) => ({
              ...p,
              images: p.images && p.images.length > 0 ? p.images : ["/images/fallback.jpg"],
            }))
        : [];
      setProducts(adjustedProducts);

      const categoriesArray = Array.isArray(categoryData)
        ? categoryData
        : Array.isArray(categoryData.data)
        ? categoryData.data
        : [];
      const validCategories = categoriesArray.filter(
        (cat: unknown): cat is Category => typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat
      );
      setCategories(validCategories);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load data. Please try again.");
      setCategories([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false);
        setEditingProduct(undefined);
        setDeleteConfirmId(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSubmit = useCallback(
  async (product: Product) => {
    setIsLoading(true);
    const tempId = editingProduct ? product._id : `temp-${Date.now()}`;
    const optimisticProduct = { ...product, _id: tempId, images: product.images || ["/images/fallback.jpg"] };

    setProducts((prev) =>
      editingProduct
        ? prev.map((p) => (p._id === editingProduct._id ? optimisticProduct : p))
        : [...prev, optimisticProduct]
    );

    try {
      const url = editingProduct
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/product/${editingProduct._id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/product`;
      const method = editingProduct ? "PATCH" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: product.name,
          description: product.description,
          flavorProfile: product.flavorProfile || "",
          tobaccoContent: product.tobaccoContent,
          packType: product.packType,
          stock: product.stock,
          isFeatured: product.isFeatured,
          category: product.category,
          brand: product.brand || "",
          images: product.images || [],
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to ${editingProduct ? "update" : "save"} product.`);
      }

   
      await fetchData(); 

    } catch (err: unknown) {
      setProducts((prev) =>
        editingProduct
          ? prev.map((p) => (p._id === editingProduct._id ? editingProduct : p))
          : prev.filter((p) => p._id !== tempId)
      );
      setError(err instanceof Error ? err.message : "Failed to save product.");
    } finally {
      setIsLoading(false);
      setIsPopupOpen(false);
      setEditingProduct(undefined);
    }
  },
  [editingProduct, fetchData]
);


  const handleDelete = useCallback(
    async (id: string) => {
      setIsLoading(true);
      const deletedProduct = products.find((p) => p._id === id);
      setProducts((prev) => prev.filter((p) => p._id !== id));

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/${id}`, {
          method: "DELETE",
        });
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || "Failed to delete product.");
        }
        setDeleteConfirmId(null);
      } catch (err: unknown) {
        setProducts((prev) => (deletedProduct ? [...prev, deletedProduct] : prev));
        setError(err instanceof Error ? err.message : "Failed to delete product.");
      } finally {
        setIsLoading(false);
      }
    },
    [products]
  );

  const handleEdit = useCallback((product: Product) => {
    setEditingProduct(product);
    setIsPopupOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Product Dashboard</h1>
          <button
            onClick={() => {
              setEditingProduct(undefined);
              setIsPopupOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
            disabled={isLoading}
            aria-label="Add new product"
          >
            <Plus className="h-5 w-5" /> Add Product
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-4 flex items-center shadow-sm">
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        {isLoading && (
          <div className="flex justify-center mb-4">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          
          <div className="overflow-auto max-h-[600px]">

            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[80px]">Image</th>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[150px]">Product Name</th>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[120px]">Flavor Profile</th>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[100px]">Tobacco Content</th>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[100px]">Pack Type</th>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[80px]">Stock</th>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[80px]">Featured</th>
                  <th className="p-3 text-sm font-medium text-gray-600 min-w-[120px]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id || `temp-${Date.now()}`} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3">
                      {product.images && product.images.length > 0 ? (
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          width={40}
                          height={40}
                          className="rounded-md object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="h-10 w-10 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-xs">
                          No Image
                        </div>
                      )}
                    </td>
                    <td className="p-3 text-gray-700">{product.name}</td>
                    <td className="p-3 text-gray-600">{product.flavorProfile || "N/A"}</td>
                    <td className="p-3 text-gray-600">{product.tobaccoContent}%</td>
                    <td className="p-3 text-gray-600">{product.packType}</td>
                    <td className="p-3 text-gray-600">{product.stock}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          product.isFeatured ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {product.isFeatured ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="p-3 flex gap-2 mt-8">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-1.5 text-blue-600 hover:text-blue-800 rounded-full bg-blue-100 hover:bg-blue-200 transition-all"
                        disabled={isLoading}
                        title="Edit product"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(product._id)}
                        className="p-1.5 text-red-600 hover:text-red-800 rounded-full bg-red-100 hover:bg-red-200 transition-all"
                        disabled={isLoading}
                        title="Delete product"
                        aria-label={`Delete ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <ProductForm
          isOpen={isPopupOpen}
          onClose={() => {
            setIsPopupOpen(false);
            setEditingProduct(undefined);
          }}
          onSubmit={handleSubmit}
          initialProduct={editingProduct}
          categories={categories}
          isLoading={isLoading}
        />

        <DeleteConfirmModal
          isOpen={deleteConfirmId !== null}
          onClose={() => setDeleteConfirmId(null)}
          onConfirm={() => deleteConfirmId && handleDelete(deleteConfirmId)}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}