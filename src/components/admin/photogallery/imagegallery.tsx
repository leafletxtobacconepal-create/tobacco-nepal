


"use client";

import { useState, useCallback, useEffect } from "react";
import type React from "react";
import { Loader2, Plus, X } from "lucide-react";
import Image from "next/image";
import type { ImageItem, Category } from "@/app/types";

interface ImageGalleryFormProps {
  isOpen: boolean;
  initialImageGalleryItem?: ImageItem;
  onSubmit: (formData: FormData) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function ImageGalleryForm({
  isOpen,
  initialImageGalleryItem,
  onSubmit,
  onClose,
  isLoading,
}: ImageGalleryFormProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [caption, setCaption] = useState(initialImageGalleryItem?.caption || "");
  const [isFeatured, setIsFeatured] = useState(initialImageGalleryItem?.isFeatured || false);
  const [category, setCategory] = useState(initialImageGalleryItem?.category || "");
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialImageGalleryItem?.image.secureUrl || null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true);
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/category`);
        if (!response.ok) {
          throw new Error(`Failed to fetch categories: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        const fetchedCategories = Array.isArray(data.data) ? data.data : [];
        setCategories(fetchedCategories);
      } catch (err: unknown) {
        console.error("Error fetching categories:", err);
        setError(err instanceof Error ? err.message : "Failed to load categories.");
      } finally {
        setLoadingCategories(false);
      }
    };

    if (isOpen) {
      fetchCategories();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setImageFile(null);
      setCaption(initialImageGalleryItem?.caption || "");
      setIsFeatured(initialImageGalleryItem?.isFeatured || false);
      setCategory(initialImageGalleryItem?.category || "");
      setPreviewUrl(initialImageGalleryItem?.image.secureUrl || null);
      setError(null);
      setFieldErrors({});
    }
  }, [isOpen, initialImageGalleryItem]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setFieldErrors((prev) => ({ ...prev, image: "" }));
    }
  }, []);

  const handleCaptionChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setCaption(e.target.value);
    setFieldErrors((prev) => ({ ...prev, caption: "" }));
  }, []);

  const handleIsFeaturedChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setIsFeatured(e.target.checked);
  }, []);

  const handleCategoryChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value);
    setFieldErrors((prev) => ({ ...prev, category: "" }));
  }, []);

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {};

    if (!initialImageGalleryItem && !imageFile) {
      errors.image = "Image file is required for new uploads.";
    }

    if (!caption.trim()) {
      errors.caption = "Caption is required.";
    }
    if (!category.trim()) {
      errors.category = "Category is required.";
    }
    return errors;
  }, [imageFile, caption, category, initialImageGalleryItem]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }
      setError(null);

      const formData = new FormData();
      if (imageFile) {
        formData.append("image", imageFile);
      }
      formData.append("caption", caption);
      formData.append("isFeatured", String(isFeatured));
      formData.append("category", category);

      try {
        await onSubmit(formData);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : "Failed to save image.";
        console.error("Form submission error:", err);
        setError(errorMessage);
      }
    },
    [imageFile, caption, isFeatured, category, onSubmit, validateForm],
  );

  if (!isOpen) return null;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            {initialImageGalleryItem ? "Edit Image" : "Add New Image"}
          </h2>
          <p className="text-gray-600 mt-2">
            {initialImageGalleryItem ? "Update image details in the gallery" : "Upload a new image to the gallery"}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
          aria-label="Close form"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center">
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
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-3">
                Image File
              </label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                required={!initialImageGalleryItem}
              />
              {fieldErrors.image && <p className="text-red-600 text-sm mt-2">{fieldErrors.image}</p>}
              {previewUrl && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Current Image:</p>
                  <div className="relative w-full bg-white rounded-xl overflow-hidden">
                    <div className="relative w-full h-64 flex items-center justify-center">
                      <Image
                        src={previewUrl}
                        alt="Image preview"
                        fill
                        style={{ objectFit: "contain" }}
                        className="rounded-xl"
                      />
                    </div>
                
                  </div>
                </div>
              )}
            </div>
            <div>
              <label htmlFor="caption" className="block text-sm font-semibold text-gray-700 mb-3">
                Caption *
              </label>
              <input
                id="caption"
                name="caption"
                type="text"
                value={caption}
                onChange={handleCaptionChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter image caption"
                required
              />
              {fieldErrors.caption && <p className="text-red-600 text-sm mt-2">{fieldErrors.caption}</p>}
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-3">
                Category *
              </label>
              {loadingCategories ? (
                <div className="w-full p-4 border border-gray-300 rounded-xl bg-gray-50 text-gray-500 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Loading categories...
                </div>
              ) : (
                <select
                  id="category"
                  name="category"
                  value={category}
                  onChange={handleCategoryChange}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                  required
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.categoryName}
                    </option>
                  ))}
                </select>
              )}
              {fieldErrors.category && <p className="text-red-600 text-sm mt-2">{fieldErrors.category}</p>}
            </div>
            <div className="flex items-center gap-3">
              <input
                id="isFeatured"
                name="isFeatured"
                type="checkbox"
                checked={isFeatured}
                onChange={handleIsFeaturedChange}
                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="isFeatured" className="text-sm font-semibold text-gray-700">
                Mark as Featured
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm cursor-pointer"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {initialImageGalleryItem ? "Updating..." : "Uploading..."}
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                {initialImageGalleryItem ? "Update Image" : "Upload Image"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}