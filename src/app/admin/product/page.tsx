
"use client"
import { useState, useEffect, useCallback } from "react"
import { Plus, Loader2, Pencil, Trash2, Package, TrendingUp, Archive, Star } from "lucide-react"
import Image from "next/image"

import ProductForm from "./productfrom"
import DeleteConfirmModal from "./deleteconfrimmodal"
import type { Product, Category } from "../../types"

export default function ProductPage() {
<<<<<<< Updated upstream
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(products.length === 0)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product`, { cache: "no-store" }),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, { cache: "no-store" }),
      ])

      if (!productResponse.ok) throw new Error(`Failed to fetch products: ${productResponse.statusText}`)
      if (!categoryResponse.ok) throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`)

      const [productData, categoryData] = await Promise.all([productResponse.json(), categoryResponse.json()])

      const adjustedProducts = Array.isArray(productData)
        ? productData
            .filter((p: Product) => p._id) // Ensure _id exists
            .map((p: Product) => ({
              ...p,
              images: p.images && p.images.length > 0 ? p.images : ["/images/fallback.jpg"],
            }))
        : []

      setProducts(adjustedProducts)

      const categoriesArray = Array.isArray(categoryData)
        ? categoryData
        : Array.isArray(categoryData.data)
          ? categoryData.data
          : []

      const validCategories = categoriesArray.filter(
        (cat: unknown): cat is Category =>
          typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat,
      )

      setCategories(validCategories)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load data. Please try again.")
      setCategories([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false)
        setEditingProduct(undefined)
        setDeleteConfirmId(null)
      }
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  const handleSubmit = useCallback(
    async (product: Product) => {
      setIsLoading(true)
      const tempId = editingProduct ? product._id : `temp-${Date.now()}`
      const optimisticProduct = { ...product, _id: tempId, images: product.images || ["/images/fallback.jpg"] }

      setProducts((prev) =>
        editingProduct
          ? prev.map((p) => (p._id === editingProduct._id ? optimisticProduct : p))
          : [...prev, optimisticProduct],
      )

      try {
        const url = editingProduct
          ? `${process.env.NEXT_PUBLIC_API_URL}/api/product/${editingProduct._id}`
          : `${process.env.NEXT_PUBLIC_API_URL}/api/product`
        const method = editingProduct ? "PATCH" : "POST"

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
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.message || `Failed to ${editingProduct ? "update" : "save"} product.`)
        }

        await fetchData()
      } catch (err: unknown) {
        setProducts((prev) =>
          editingProduct
            ? prev.map((p) => (p._id === editingProduct._id ? editingProduct : p))
            : prev.filter((p) => p._id !== tempId),
        )
        setError(err instanceof Error ? err.message : "Failed to save product.")
      } finally {
        setIsLoading(false)
        setIsPopupOpen(false)
        setEditingProduct(undefined)
      }
    },
    [editingProduct, fetchData],
  )

  const handleDelete = useCallback(
    async (id: string) => {
      setIsLoading(true)
      const deletedProduct = products.find((p) => p._id === id)
      setProducts((prev) => prev.filter((p) => p._id !== id))

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product/${id}`, {
          method: "DELETE",
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.message || "Failed to delete product.")
        }

        setDeleteConfirmId(null)
      } catch (err: unknown) {
        setProducts((prev) => (deletedProduct ? [...prev, deletedProduct] : prev))
        setError(err instanceof Error ? err.message : "Failed to delete product.")
      } finally {
        setIsLoading(false)
      }
    },
    [products],
  )

  const handleEdit = useCallback((product: Product) => {
    setEditingProduct(product)
    setIsPopupOpen(true)
  }, [])

  // Calculate stats
  const totalProducts = products.length
  const featuredProducts = products.filter((p) => p.isFeatured).length
  const lowStockProducts = products.filter((p) => p.stock < 10).length
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Product Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Manage your premium tobacco product inventory</p>
            </div>
            <button
              onClick={() => {
                setEditingProduct(undefined)
                setIsPopupOpen(true)
              }}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
              disabled={isLoading}
              aria-label="Add new product"
            >
              <Plus className="h-5 w-5" />
              Add New Product
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Products</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalProducts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <Package className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Featured Items</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{featuredProducts}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-xl">
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Low Stock</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{lowStockProducts}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-xl">
                <TrendingUp className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Stock</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalStock}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <Archive className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-sm">
            <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              <span className="text-gray-700 font-medium">Loading products...</span>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Product Inventory</h2>
            <p className="text-gray-600 text-sm mt-1">Manage and monitor your product catalog</p>
          </div>

          <div className="overflow-auto max-h-[700px]">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[100px]">Image</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[250px]">Product Details</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[180px]">Specifications</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[120px]">Stock Level</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[100px]">Featured</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[100px]">Availability</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[120px]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product, index) => (
                  <tr
                    key={product._id || `temp-${Date.now()}`}
                    className="hover:bg-blue-50/50 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4">
                      <div className="relative">
                        {product.images && product.images.length > 0 ? (
                          <Image
                            src={product.images[0] || "/placeholder.svg"}
                            alt={product.name}
                            width={60}
                            height={60}
                            className="rounded-xl object-cover shadow-md border-2 border-gray-100 group-hover:border-blue-200 transition-all duration-200"
                            unoptimized
                          />
                        ) : (
                          <div className="h-15 w-15 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-500 text-xs font-medium shadow-md">
                            No Image
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900 text-base leading-tight">{product.name}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 max-w-[200px]">
                          {product.description}
                        </p>
                        {product.brand && (
                          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-md">
                            {product.brand}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="space-y-3">
=======
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(7);
    const [totalProducts, setTotalProducts] = useState(0);
    const [featuredTotal, setFeaturedTotal] = useState(0);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const [productResponse, categoryResponse] = await Promise.all([
                fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product?page=${page}&limit=${limit}`, { cache: "no-store" }),
                fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`, { cache: "no-store" }),
            ]);

            if (!productResponse.ok) {
                console.error("Product API Error:", await productResponse.text());
                throw new Error(`Failed to fetch products: ${productResponse.statusText}`);
            }
            if (!categoryResponse.ok) {
                console.error("Category API Error:", await categoryResponse.text());
                throw new Error(`Failed to fetch categories: ${categoryResponse.statusText}`);
            }

            const [productData, categoryData] = await Promise.all([productResponse.json(), categoryResponse.json()]);

            const adjustedProducts = Array.isArray(productData.data)
                ? productData.data
                : Array.isArray(productData)
                    ? productData
                    : [];
            setProducts(
                adjustedProducts
                    .filter((p: Product) => p._id)
                    .map((p: Product) => ({
                        ...p,
                        images: p.images && p.images.length > 0 ? p.images : [{ publicId: "fallback", url: "/images/fallback.jpg", _id: "fallback" }],
                    })),
            );
            setTotalProducts(productData.pagination?.totalItems || 0);
            setFeaturedTotal(productData.pagination?.featuredTotal || adjustedProducts.filter((p: Product) => p.isFeatured).length);

            const categoriesArray = Array.isArray(categoryData)
                ? categoryData
                : Array.isArray(categoryData.data)
                    ? categoryData.data
                    : [];
            setCategories(
                categoriesArray.filter(
                    (cat: unknown): cat is Category =>
                        typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat,
                ),
            );
        } catch (err: unknown) {
            console.error("Fetch Data Error:", err);
            setError(err instanceof Error ? err.message : "Failed to load data. Please try again.");
            setProducts([]);
            setCategories([]);
            setTotalProducts(0);
            setFeaturedTotal(0);
        } finally {
            setIsLoading(false);
        }
    }, [page, limit]);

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
        async (product: Product & { imageFiles?: File[] }) => {
            setIsLoading(true);
            const tempId = editingProduct ? product._id : `temp-${Date.now()}`;
            const optimisticProduct = {
                ...product,
                _id: tempId,
                images: product.images && product.images.length > 0 ? product.images : [{ publicId: "fallback", url: "/images/fallback.jpg", _id: "fallback" }],
            };

            setProducts((prev) =>
                editingProduct
                    ? prev.map((p) => (p._id === editingProduct._id ? optimisticProduct : p))
                    : [...prev, optimisticProduct],
            );

            try {
                const url = editingProduct
                    ? `${process.env.NEXT_PUBLIC_API_URL}/api/product/${editingProduct._id}`
                    : `${process.env.NEXT_PUBLIC_API_URL}/api/product`;
                const method = editingProduct ? "PATCH" : "POST";

                const formData = new FormData();
                formData.append("name", product.name);
                formData.append("description", product.description);
                formData.append("flavorProfile", product.flavorProfile || "");
                formData.append("tobaccoContent", product.tobaccoContent.toString());
                formData.append("packType", product.packType);
                formData.append("isFeatured", product.isFeatured.toString());
                formData.append("category", product.category);
                formData.append("brand", product.brand || "");
                product.imageFiles?.forEach((file) => {
                    formData.append("images", file);
                });

                if (!product.imageFiles?.length && product.images?.length) {
                    formData.append("existingImages", JSON.stringify(product.images));
                }

                const response = await fetch(url, {
                    method,
                    body: formData,
                });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(errorData.message || `Failed to ${editingProduct ? "update" : "save"} product.`);
                }

                // Update totalProducts and featuredTotal
                if (!editingProduct) {
                    setTotalProducts((prev) => prev + 1);
                    if (product.isFeatured) {
                        setFeaturedTotal((prev) => prev + 1);
                    }
                } else if (editingProduct && product.isFeatured !== editingProduct.isFeatured) {
                    setFeaturedTotal((prev) => (product.isFeatured ? prev + 1 : prev - 1));
                }

                // Navigate to the correct page for new products
                const newTotalProducts = editingProduct ? totalProducts : totalProducts + 1;
                const newPage = editingProduct ? page : Math.ceil(newTotalProducts / limit);
                if (!editingProduct && newTotalProducts > page * limit) {
                    setPage(newPage);
                }

                await fetchData();
            } catch (err: unknown) {
                setProducts((prev) =>
                    editingProduct
                        ? prev.map((p) => (p._id === editingProduct._id ? editingProduct : p))
                        : prev.filter((p) => p._id !== tempId),
                );
                setError(err instanceof Error ? err.message : "Failed to save product.");
            } finally {
                setIsLoading(false);
                setIsPopupOpen(false);
                setEditingProduct(undefined);
            }
        },
        [editingProduct, fetchData, page, limit, totalProducts],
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

                // Update totalProducts and featuredTotal
                setTotalProducts((prev) => prev - 1);
                if (deletedProduct?.isFeatured) {
                    setFeaturedTotal((prev) => prev - 1);
                }

                setDeleteConfirmId(null);
                await fetchData();
            } catch (err: unknown) {
                setProducts((prev) => (deletedProduct ? [...prev, deletedProduct] : prev));
                setError(err instanceof Error ? err.message : "Failed to delete product.");
            } finally {
                setIsLoading(false);
            }
        },
        [products, fetchData],
    );

    const handleEdit = useCallback((product: Product) => {
        setEditingProduct(product);
        setIsPopupOpen(true);
    }, []);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= Math.ceil(totalProducts / limit)) {
            console.log(`Navigating to page ${newPage}, totalProducts: ${totalProducts}, limit: ${limit}`);
            setPage(newPage);
        }
    };

    const handleLimitChange = (newLimit: number) => {
        setLimit(newLimit);
        setPage(1); // Reset to first page when limit changes
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Header Section */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
>>>>>>> Stashed changes
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                                Product Management
                            </h1>
                            <p className="text-gray-600 mt-2 text-lg">Manage your premium tobacco product inventory</p>
                        </div>
<<<<<<< Updated upstream
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                              Tobacco
                            </span>
                            <span className="text-sm font-semibold text-gray-900">{product.tobaccoContent}%</span>
                          </div>
                          <div>
                            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                              Pack
                            </span>
                            <span className="text-sm text-gray-700">{product.packType}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Quantity:</span>
                          <span
                            className={`text-lg font-bold ${
                              product.stock < 10
                                ? "text-red-600"
                                : product.stock < 50
                                  ? "text-yellow-600"
                                  : "text-green-600"
                            }`}
                          >
                            {product.stock}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-300 ${
                              product.stock < 10 ? "bg-red-500" : product.stock < 50 ? "bg-yellow-500" : "bg-green-500"
                            }`}
                            style={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                          ></div>
                        </div>
                        {product.stock < 10 && (
                          <span className="text-xs text-red-600 font-medium">Low Stock Alert</span>
                        )}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center">
                        <span
                          className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-semibold ${
                            product.isFeatured
                              ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                              : "bg-gray-100 text-gray-700 border border-gray-200"
                          }`}
                        >
                          {product.isFeatured ? (
                            <>
                              <Star className="h-4 w-4 mr-1 fill-current" />
                              Featured
                            </>
                          ) : (
                            "Standard"
                          )}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center">
                        <span
                          className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-semibold ${
                            product.stock > 0
                              ? "bg-green-100 text-green-800 border border-green-200"
                              : "bg-red-100 text-red-800 border border-red-200"
                          }`}
                        >
                          {product.stock > 0 ? "In Stock" : "Out of Stock"}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2 justify-center">
=======
>>>>>>> Stashed changes
                        <button
                            onClick={() => {
                                setEditingProduct(undefined);
                                setIsPopupOpen(true);
                            }}
                            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                            disabled={isLoading}
                            aria-label="Add new product"
                        >
                            <Plus className="h-5 w-5" />
                            Add New Product
                        </button>
<<<<<<< Updated upstream
                        <button
                          onClick={() => setDeleteConfirmId(product._id)}
                          className="p-2 text-red-600 hover:text-red-800 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
                          disabled={isLoading}
                          title="Delete product"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {products.length === 0 && !isLoading && (
              <div className="text-center py-16">
                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">Get started by adding your first product to the inventory.</p>
                <button
                  onClick={() => {
                    setEditingProduct(undefined)
                    setIsPopupOpen(true)
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                >
                  <Plus className="h-5 w-5" />
                  Add Your First Product
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <ProductForm
        isOpen={isPopupOpen}
        onClose={() => {
          setIsPopupOpen(false)
          setEditingProduct(undefined)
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
  )
}


=======
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm font-medium">Total Products</p>
                                <p className="text-3xl font-bold text-gray-900 mt-1">{totalProducts}</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-xl">
                                <Package className="h-8 w-8 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm font-medium">Featured Items</p>
                                <p className="text-3xl font-bold text-gray-900 mt-1">{featuredTotal}</p>
                            </div>
                            <div className="p-3 bg-yellow-100 rounded-xl">
                                <Star className="h-8 w-8 text-yellow-600" />
                            </div>
                        </div>
                    </div>
                </div>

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
                            <span className="text-gray-700 font-medium">Loading products...</span>
                        </div>
                    </div>
                )}

                {/* Products Table */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
                        <h2 className="text-xl font-bold text-gray-900">Product Inventory</h2>
                        <p className="text-gray-600 text-sm mt-1">Manage and monitor your product catalog</p>
                    </div>

                    <div className="overflow-auto max-h-[700px]">
                        <table className="w-full" role="grid" aria-label="Product inventory table">
                            <thead className="bg-gray-50 sticky top-0 z-10">
                                <tr>
                                    <th
                                        className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[100px]"
                                        scope="col"
                                        aria-sort="none"
                                    >
                                        Image
                                    </th>
                                    <th
                                        className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[250px]"
                                        scope="col"
                                        aria-sort="none"
                                    >
                                        Product Details
                                    </th>
                                    <th
                                        className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[180px]"
                                        scope="col"
                                        aria-sort="none"
                                    >
                                        Specifications
                                    </th>
                                    <th
                                        className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[100px]"
                                        scope="col"
                                        aria-sort="none"
                                    >
                                        Featured
                                    </th>
                                    <th
                                        className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[120px]"
                                        scope="col"
                                        aria-sort="none"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100" role="rowgroup">
                                {products.map((product, index) => (
                                    <tr
                                        key={product._id || `temp-${Date.now()}`}
                                        className="hover:bg-blue-50/50 transition-all duration-200 group"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                        role="row"
                                    >
                                        <td className="p-4" role="cell">
                                            <div className="relative">
                                                {product.images && product.images.length > 0 ? (
                                                    <Image
                                                        src={product.images[0]?.url || "/placeholder.svg"}
                                                        alt={product.name}
                                                        width={60}
                                                        height={60}
                                                        className="rounded-xl object-cover shadow-md border-2 border-gray-100 group-hover:border-blue-200 transition-all duration-200"
                                                        unoptimized
                                                    />
                                                ) : (
                                                    <div className="h-15 w-15 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-500 text-xs font-medium shadow-md">
                                                        No Image
                                                    </div>
                                                )}
                                            </div>
                                        </td>

                                        <td className="p-4" role="cell">
                                            <div className="space-y-2">
                                                <h3 className="font-semibold text-gray-900 text-base leading-tight">{product.name}</h3>
                                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 max-w-[200px]">
                                                    {product.description}
                                                </p>
                                                {product.brand && (
                                                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-md">
                                                        {product.brand}
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="p-4" role="cell">
                                            <div className="space-y-3">
                                                <div>
                                                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                                                        Flavor
                                                    </span>
                                                    <span className="text-sm text-gray-700 leading-tight max-w-[150px] break-words">
                                                        {product.flavorProfile || "Not specified"}
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div>
                                                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                                                            Tobacco
                                                        </span>
                                                        <span className="text-sm font-semibold text-gray-900">{product.tobaccoContent}%</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-1">
                                                            Pack
                                                        </span>
                                                        <span className="text-sm text-gray-700">{product.packType}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="p-4" role="cell">
                                            <div className="flex justify-center">
                                                <span
                                                    className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-semibold ${product.isFeatured
                                                            ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                                                            : "bg-gray-100 text-gray-700 border border-gray-200"
                                                        }`}
                                                >
                                                    {product.isFeatured ? (
                                                        <>
                                                            <Star className="h-4 w-4 mr-1 fill-current" />
                                                            Featured
                                                        </>
                                                    ) : (
                                                        "Standard"
                                                    )}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="p-4" role="cell">
                                            <div className="flex gap-2 justify-center">
                                                <button
                                                    onClick={() => handleEdit(product)}
                                                    className="p-2 text-blue-600 hover:text-blue-800 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
                                                    disabled={isLoading}
                                                    title="Edit product"
                                                    aria-label={`Edit ${product.name}`}
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => setDeleteConfirmId(product._id)}
                                                    className="p-2 text-red-600 hover:text-red-800 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
                                                    disabled={isLoading}
                                                    title="Delete product"
                                                    aria-label={`Delete ${product.name}`}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {products.length === 0 && !isLoading && (
                            <div className="text-center py-16">
                                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
                                <p className="text-gray-500 mb-6">Get started by adding your first product to the inventory.</p>
                                <button
                                    onClick={() => {
                                        setEditingProduct(undefined);
                                        setIsPopupOpen(true);
                                    }}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                                >
                                    <Plus className="h-5 w-5" />
                                    Add Your First Product
                                </button>
                            </div>
                        )}
                    </div>


                    {products.length > 0 && (
                        <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
                            <div className="flex items-center gap-4 mb-4 sm:mb-0">
                                <span className="text-sm text-gray-700">
                                    Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalProducts)} of {totalProducts} products
                                </span>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-700">Products per page:</span>
                                    <select
                                        value={limit}
                                        onChange={(e) => handleLimitChange(Number(e.target.value))}
                                        className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        disabled={isLoading}
                                    >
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
                                <span className="text-sm text-gray-700">Page {page} of {Math.ceil(totalProducts / limit)}</span>
                                <button
                                    onClick={() => handlePageChange(page + 1)}
                                    disabled={page === Math.ceil(totalProducts / limit) || isLoading}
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
    );
}
>>>>>>> Stashed changes
