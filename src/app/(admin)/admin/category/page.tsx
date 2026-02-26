"use client";
import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Pencil, Trash2, FolderOpen } from "lucide-react";
import { Category, CategoryWithProducts } from "@/app/types";
import CategoryForm from "../../../../components/admin/category/category-form";
import DeleteConfirmModal from "../../../../components/admin/category/delete";



export default function CategoryPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<CategoryWithProducts[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    
  });

  const fetchData = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL is not defined");
      }
      const response = await fetch(`${apiUrl}/api/category`, {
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
        console.error("Category API Error:", errorText);
        throw new Error(`Failed to fetch categories: ${response.statusText}`);
      }

      const data = await response.json();
      const categoriesArray = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : [];

      const validCategories = categoriesArray
        .filter(
          (cat: unknown): cat is CategoryWithProducts =>
            typeof cat === "object" && cat !== null && "_id" in cat && "categoryName" in cat,
        )
        .map((cat: CategoryWithProducts) => ({
          ...cat,
          products: cat.products || [],
        }));

      setCategories(validCategories);
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load categories. Please try again.");
      setCategories([]);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    setIsAuthenticated(true);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [fetchData, isAuthenticated]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false);
        setEditingCategory(undefined);
        setDeleteConfirmId(null);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSubmit = useCallback(
    async (category: Category) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setIsLoading(true);
      const tempId = editingCategory ? category._id : `temp-${Date.now()}`;
      const optimisticCategory = {
        ...category,
        _id: tempId,
        products: editingCategory ? categories.find((c) => c._id === editingCategory._id)?.products || [] : [],
      };

      setCategories((prev) =>
        editingCategory
          ? prev.map((c) => (c._id === editingCategory._id ? optimisticCategory : c))
          : [...prev, optimisticCategory],
      );

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          throw new Error("API URL is not defined");
        }
        const url = editingCategory ? `${apiUrl}/api/category/${editingCategory._id}` : `${apiUrl}/api/category`;
        const method = editingCategory ? "PUT" : "POST";

        const response = await fetch(url, {
          method,
          headers: getAuthHeaders(),
          body: JSON.stringify({
            categoryName: category.categoryName,
          }),
          credentials: "include", 
        });

        if (response.status === 401) {
          setIsAuthenticated(false);
          router.push("/login");
          throw new Error("Session expired. Please log in again.");
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `Failed to ${editingCategory ? "update" : "create"} category.`);
        }

        await fetchData();
        toast.success(editingCategory ? "Category updated successfully!" : "Category created successfully!");
      } catch (err: unknown) {
        setCategories((prev) =>
          editingCategory
            ? prev.map((c) =>
                c._id === editingCategory._id ? categories.find((orig) => orig._id === editingCategory._id) || c : c,
              )
            : prev.filter((c) => c._id !== tempId),
        );
        setError(err instanceof Error ? err.message : "Failed to save category.");
      } finally {
        setIsLoading(false);
        setIsPopupOpen(false);
        setEditingCategory(undefined);
      }
    },
    [editingCategory, categories, fetchData, isAuthenticated, router],
  );

  const handleDelete = useCallback(
    async (id: string) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setIsLoading(true);
      const deletedCategory = categories.find((c) => c._id === id);
      setCategories((prev) => prev.filter((c) => c._id !== id));

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          throw new Error("API URL is not defined");
        }
        const response = await fetch(`${apiUrl}/api/category/${id}`, {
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
          throw new Error(errorData.message || "Failed to delete category.");
        }

        setDeleteConfirmId(null);
        toast.success("Category deleted successfully!");
        await fetchData();
      } catch (err: unknown) {
        setCategories((prev) => (deletedCategory ? [...prev, deletedCategory] : prev));
        setError(err instanceof Error ? err.message : "Failed to delete category.");
      } finally {
        setIsLoading(false);
      }
    },
    [categories, fetchData, isAuthenticated, router],
  );

  const handleEdit = useCallback(
    (category: CategoryWithProducts) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setEditingCategory({
        _id: category._id,
        categoryName: category.categoryName,
      });
      setIsPopupOpen(true);
    },
    [isAuthenticated, router],
  );

  if (!isAuthenticated) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Category Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Organize and manage your product categories</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditingCategory(undefined);
                  setIsPopupOpen(true);
                }}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold cursor-pointer"
                disabled={isLoading}
                aria-label="Add new category"
              >
                <Plus className="h-5 w-5" />
                Add New Category
              </button>
              
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8">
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
              <span className="text-gray-700 font-medium">Loading categories...</span>
            </div>
          </div>
        )}

        {/* Categories Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Category Overview</h2>
            <p className="text-gray-600 text-sm mt-1">Manage your product categories</p>
          </div>

          <div className="overflow-auto max-h-[700px]">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">Category Name</th>
                  <th className="p-2 text-center text-sm font-semibold text-gray-700">ID</th>
                  <th className="p-4 text-center text-sm font-semibold text-gray-700 min-w-[120px]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading && categories.length === 0 &&
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={`skeleton-${i}`} className="animate-pulse">
                      <td className="p-4"><div className="h-5 bg-gray-200 rounded w-2/3" /></td>
                      <td className="p-3 text-center"><div className="h-4 bg-gray-200 rounded w-full mx-auto" /></td>
                      <td className="p-4"><div className="h-8 bg-gray-200 rounded w-16 mx-auto" /></td>
                    </tr>
                  ))
                }
                {categories.map((category, index) => (
                  <tr
                    key={category._id || `temp-${Date.now()}-${index}`}
                    className="hover:bg-blue-50/50 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4 pr-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FolderOpen className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-base">{category.categoryName}</h3>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 pr-2" style={{ textAlign: "center" }}>
                      <p className="text-sm text-gray-500">{category._id}</p>
                    </td>
                    <td className="p-4 pr-2">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(category)}
                          className="p-2 text-blue-600 hover:text-blue-800 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Edit category"
                          aria-label={`Edit ${category.categoryName}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(category._id)}
                          className="p-2 text-red-600 hover:text-red-800 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Delete category"
                          aria-label={`Delete ${category.categoryName}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {categories.length === 0 && !isLoading && (
              <div className="text-center py-16">
                <FolderOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No categories found</h3>
                <p className="text-gray-500 mb-6">Get started by creating your first product category.</p>
                <button
                  onClick={() => {
                    setEditingCategory(undefined);
                    setIsPopupOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                >
                  <Plus className="h-5 w-5" />
                  Create Your First Category
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <CategoryForm
        isOpen={isPopupOpen}
        onClose={() => {
          setIsPopupOpen(false);
          setEditingCategory(undefined);
        }}
        onSubmit={handleSubmit}
        initialCategory={editingCategory}
        isLoading={isLoading}
      />

      <DeleteConfirmModal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={() => deleteConfirmId && handleDelete(deleteConfirmId)}
        isLoading={isLoading}
        categoryName={categories.find((c) => c._id === deleteConfirmId)?.categoryName || ""}
      />
    </div>
  );
}