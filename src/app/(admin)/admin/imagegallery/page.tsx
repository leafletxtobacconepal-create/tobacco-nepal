"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus, Loader2, Pencil, ImageIcon, CheckSquare, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import type { ImageItem, Category } from "@/app/types";
import ImageGalleryForm from "../../../../components/admin/photogallery/imagegallery";
import DeleteConfirmModal from "../../../../components/admin/photogallery/deleteconfrimmodal";

export default function ImageGalleryPage() {
  const router = useRouter();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<ImageItem | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalImages, setTotalImages] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    accept: "application/json",
  });

  const fetchCategories = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL is not defined");
      }
      const response = await fetch(`${apiUrl}/api/category`, {
        method: "GET",
        headers: getAuthHeaders(),
        credentials: "include",
      });

      if (response.status === 401) {
        setIsAuthenticated(false);
        router.push("/login");
        throw new Error("Session expired. Please log in again.");
      }

      if (!response.ok) {
        throw new Error(`Failed to fetch categories: ${response.statusText}`);
      }
      const data = await response.json();
      setCategories(Array.isArray(data.data) ? data.data : []);
    } catch (err: unknown) {
      console.error("Error fetching categories:", err);
    }
  }, [isAuthenticated, router]);

  const fetchData = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL is not defined");
      }
      const response = await fetch(`${apiUrl}/api/image-gallery?page=${page}&limit=${limit}`, {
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
        console.error("Image Gallery API Error:", errorText);
        throw new Error(`Failed to fetch images: ${response.statusText}`);
      }

      const data = await response.json();
      const imagesArray = Array.isArray(data.data) ? data.data : [];
      const validImages = imagesArray.filter(
        (item: unknown): item is ImageItem =>
          typeof item === "object" && item !== null && "_id" in item && "image" in item && "caption" in item
      );
      setImages(validImages);
      setTotalImages(data.pagination?.totalItems || 0);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load images. Please try again.");
      setImages([]);
      setTotalImages(0);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, router, page, limit]);

  useEffect(() => {
    setIsAuthenticated(true);
    fetchCategories();
    fetchData();
  }, [fetchCategories, fetchData]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false);
        setEditingImage(undefined);
        setDeleteConfirmId(null);
        setError(null);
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
        const isEditing = !!editingImage;
        const url = isEditing
          ? `${apiUrl}/api/image-gallery/${editingImage?._id}`
          : `${apiUrl}/api/image-gallery`;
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
            throw new Error(errorData.msg || "Image or category not found.");
          } else {
            throw new Error(errorData.msg || `Failed to ${isEditing ? "update" : "upload"} image: ${response.statusText}`);
          }
        }

        await fetchData();
        toast.success(editingImage ? "Image updated successfully!" : "Image uploaded successfully!");
        setIsPopupOpen(false);
        setEditingImage(undefined);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : `Failed to ${editingImage ? "update" : "save"} image.`);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router, editingImage]
  );

  const handleEdit = useCallback(
    (imageItem: ImageItem) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setEditingImage(imageItem);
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
        const response = await fetch(`${apiUrl}/api/image-gallery/${id}`, {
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
            throw new Error(errorData.msg || "Image not found.");
          } else {
            throw new Error(errorData.msg || `Failed to delete image: ${response.statusText}`);
          }
        }

        await fetchData();
        toast.success("Image deleted successfully!");
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to delete image.");
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router]
  );

  const getCategoryName = useCallback(
    (categoryId: string) => {
      const category = categories.find((cat) => cat._id === categoryId);
      return category ? category.categoryName : "Unknown Category";
    },
    [categories]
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
        <div className="max-w-[1600px] mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Image Gallery Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Manage your product and event images</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditingImage(undefined);
                  setIsPopupOpen(true);
                  setError(null);
                }}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold cursor-pointer"
                disabled={isLoading}
                aria-label="Add new image to gallery"
              >
                <Plus className="h-5 w-5" />
                Add New Image
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8">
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
              <span className="text-gray-700 font-medium">Loading images...</span>
            </div>
          </div>
        )}

        {/* Images Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden min-h-[400px]">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Image Gallery</h2>
            <p className="text-gray-600 text-sm mt-1">Browse and manage all uploaded images</p>
          </div>
          <div className="overflow-auto max-h-[700px]">
            <table className="w-full" role="grid" aria-label="Image gallery table">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[100px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Image Preview
                  </th>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[250px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Image Details
                  </th>
                  <th
                    className="p-2 text-center text-sm font-semibold text-gray-700 min-w-[100px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Featured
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
                {isLoading && images.length === 0 &&
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={`skeleton-${i}`} className="animate-pulse">
                      <td className="p-2"><div className="h-[60px] w-[80px] bg-gray-200 rounded-xl" /></td>
                      <td className="p-2"><div className="h-4 bg-gray-200 rounded w-3/4" /></td>
                      <td className="p-2"><div className="h-6 bg-gray-200 rounded w-20 mx-auto" /></td>
                      <td className="p-2"><div className="h-8 bg-gray-200 rounded w-16 mx-auto" /></td>
                    </tr>
                  ))
                }
                {images.map((image, index) => (
                  <tr
                    key={image._id}
                    className="hover:bg-blue-50/50 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                    role="row"
                  >
                    <td className="p-2" role="cell">
                      <div className="relative">
                        {image.image?.secureUrl ? (
                          <Image
                            src={image.image.secureUrl}
                            alt={image.caption || "Gallery Image"}
                            width={80}
                            height={60}
                            className="rounded-xl object-cover w-[80px] h-[60px] shadow-md border-2 border-gray-100 group-hover:border-blue-200 transition-all duration-200"
                          />
                        ) : (
                          <div className="h-[60px] w-[80px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-500 text-xs font-medium shadow-md">
                            No Image
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-2" role="cell">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-gray-900 text-base leading-tight">{image.caption}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 max-w-[200px]">
                          Category: {getCategoryName(image.category)}
                        </p>
                      </div>
                    </td>
                    <td className="p-2 text-center" role="cell">
                      <div className="flex justify-center items-center">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-semibold ${
                            image.isFeatured
                              ? "bg-yellow-100 text-yellow-800 border border-yellow-200"
                              : "bg-gray-100 text-gray-700 border border-gray-200"
                          }`}
                        >
                          {image.isFeatured ? (
                            <>
                              <CheckSquare className="h-4 w-4 mr-1 fill-current" />
                              Featured
                            </>
                          ) : (
                            "Standard"
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="p-2 text-center" role="cell">
                      <div className="flex gap-1 justify-center items-center">
                        <button
                          onClick={() => handleEdit(image)}
                          className="p-1 text-blue-600 hover:text-blue-800 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Edit image"
                          aria-label={`Edit ${image.caption}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(image._id)}
                          className="p-1 text-red-600 hover:text-red-800 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Delete image"
                          aria-label={`Delete ${image.caption}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {images.length === 0 && !isLoading && (
              <div className="text-center py-16 bg-white">
                <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No images found</h3>
                <p className="text-gray-500 mb-6">Get started by adding your first image to the gallery.</p>
                <button
                  onClick={() => {
                    setEditingImage(undefined);
                    setIsPopupOpen(true);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                >
                  <Plus className="h-5 w-5" />
                  Add Your First Image
                </button>
              </div>
            )}
          </div>
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <span className="text-sm text-gray-700">
                  Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalImages)} of {totalImages} images
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">Images per page:</span>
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

      {/* Modal */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 ${
          isPopupOpen ? "" : "hidden"
        }`}
      >
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
          <ImageGalleryForm
            isOpen={isPopupOpen}
            onClose={() => {
              setIsPopupOpen(false);
              setEditingImage(undefined);
              setError(null);
            }}
            onSubmit={handleSubmit}
            initialImageGalleryItem={editingImage}
            isLoading={isLoading}
          />
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={deleteConfirmId !== null}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={() => {
          if (deleteConfirmId) {
            handleDelete(deleteConfirmId);
            setDeleteConfirmId(null);
          }
        }}
        isLoading={isLoading}
      />
    </div>
  );
}