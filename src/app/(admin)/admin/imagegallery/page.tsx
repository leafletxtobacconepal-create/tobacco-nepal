"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus, Loader2, Pencil, ImageIcon, Tag, CheckSquare, XCircle, Trash2 } from "lucide-react";
import type { ImageItem, Category } from "@/app/types";
import ImageGalleryForm from "../../../../../components/admin/photogallery/imagegallery";

export default function ImageGalleryPage() {
  const router = useRouter();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<ImageItem | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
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
      const response = await fetch(`${apiUrl}/api/image-gallery`, {
        method: "GET",
        headers: getAuthHeaders(),
  next: { revalidate: 60 } ,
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
          typeof item === "object" && item !== null && "_id" in item && "image" in item && "caption" in item,
      );
      setImages(validImages);
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load images. Please try again.");
      setImages([]);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    // Set authenticated to true (assuming authentication is handled elsewhere)
    setIsAuthenticated(true);
    fetchCategories();
    fetchData();
  }, [router, fetchCategories, fetchData]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCategories();
      fetchData();
    }
  }, [fetchCategories, fetchData, isAuthenticated]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false);
        setEditingImage(undefined);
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
        setIsPopupOpen(false);
        setEditingImage(undefined);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : `Failed to ${editingImage ? "update" : "save"} image.`);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router, editingImage],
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
    [isAuthenticated, router],
  );

  const handleDelete = useCallback(
    async (id: string) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      if (!confirm("Are you sure you want to delete this image? This action cannot be undone.")) {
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
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to delete image.");
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router],
  );

  const getCategoryName = useCallback(
    (categoryId: string) => {
      const category = categories.find((cat) => cat._id === categoryId);
      return category ? category.categoryName : "Unknown Category";
    },
    [categories],
  );

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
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
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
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
              <span className="text-gray-700 font-medium">Loading images...</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Image Gallery</h2>
            <p className="text-gray-600 text-sm mt-1">Browse and manage all uploaded images</p>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.length > 0
              ? images.map((imageItem, index) => (
                  <div
                    key={imageItem._id}
                    className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transform hover:scale-105 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="relative w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                      {imageItem.image?.secureUrl ? (
                        <Image
                          src={imageItem.image.secureUrl || "/placeholder.svg"}
                          alt={imageItem.caption || "Gallery Image"}
                          layout="fill"
                          objectFit="contain"
                          className="transition-transform duration-300 group-hover:scale-110"
                        />
                      ) : (
                        <ImageIcon className="h-12 w-12 text-gray-300" />
                      )}
                    </div>
                    <div className="p-4 space-y-2">
                      <p className="text-sm font-semibold text-gray-800 line-clamp-2">{imageItem.caption}</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Tag className="h-3 w-3 mr-1" />
                        <span>Category: {getCategoryName(imageItem.category)}</span>
                      </div>
                      {imageItem.isFeatured && (
                        <div className="flex items-center text-xs text-blue-600 font-medium">
                          <CheckSquare className="h-3 w-3 mr-1" />
                          <span>Featured</span>
                        </div>
                      )}
                      <div className="pt-2 flex gap-2">
                        <button
                          onClick={() => handleEdit(imageItem)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 rounded-lg bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isLoading}
                          title="Edit image details (Uploads new version)"
                          aria-label="Edit image details"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(imageItem._id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:text-red-800 rounded-lg bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isLoading}
                          title="Delete image"
                          aria-label="Delete image"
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
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">No images found in gallery</h3>
                    <p className="text-gray-500 mb-6">Get started by uploading your first image.</p>
                    <button
                      onClick={() => {
                        setEditingImage(undefined);
                        setIsPopupOpen(true);
                        setError(null);
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                    >
                      <Plus className="h-5 w-5" />
                      Upload Your First Image
                    </button>
                  </div>
                )}
          </div>
        </div>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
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
      )}
    </div>
  );
}