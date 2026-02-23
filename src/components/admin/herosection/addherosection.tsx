

"use client";
import { useState, useCallback } from "react";
import type React from "react";
import { Loader2, Plus, X, Upload } from "lucide-react";
import Image from "next/image";
import { HeroSection } from "@/app/types";

interface AddHeroSectionProps {
  onSubmit: (heroSection: HeroSection, imageFile?: File) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function AddHeroSection({ onSubmit, onClose, isLoading }: AddHeroSectionProps) {
  const [formData, setFormData] = useState<HeroSection>({
    _id: "",
    title: "",
    subtitle: "",
    imageUrl: null,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    },
    [],
  );

  const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData((prev) => ({
          ...prev,
          imageUrl: e.target?.result as string,
        }));
        setFieldErrors((prev) => ({ ...prev, imageUrl: "" }));
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {};
    if (!formData.title.trim()) {
      errors.title = "Title is required.";
    }
    if (!formData.subtitle.trim()) {
      errors.subtitle = "Subtitle is required.";
    }
    if (!imageFile && !formData.imageUrl) {
      errors.imageUrl = "Image is required.";
    }
    return errors;
  }, [formData, imageFile]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }
      setError(null);
      try {
        await onSubmit({ ...formData, _id: `temp-${Date.now()}` }, imageFile || undefined);
        setFormData({
          _id: "",
          title: "",
          subtitle: "",
          imageUrl: null,
        });
        setImageFile(null);
        onClose();
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to create hero section.");
      }
    },
    [formData, imageFile, onSubmit, onClose, validateForm],
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Add New Hero Section
          </h2>
          <p className="text-gray-600 mt-2">Create a new hero banner for your homepage</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center">
            <svg
              className="h-5 w-5 mr-3 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
              Content Information
            </h3>

            <div>
              <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
                Title *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter hero section title"
                required
              />
              {fieldErrors.title && <p className="text-red-600 text-sm mt-2">{fieldErrors.title}</p>}
            </div>

            <div>
              <label htmlFor="subtitle" className="block text-sm font-semibold text-gray-700 mb-3">
                Subtitle *
              </label>
              <textarea
                id="subtitle"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm resize-none"
                rows={4}
                placeholder="Enter hero section subtitle"
                required
              />
              {fieldErrors.subtitle && (
                <p className="text-red-600 text-sm mt-2">{fieldErrors.subtitle}</p>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">Image</h3>

            <div>
              <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-3">
                Hero Image *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="image"
                      className="cursor-pointer text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Choose Image
                    </label>
                    <p className="text-gray-500 text-sm mt-1">PNG, JPG, GIF up to 10MB</p>
                    <input
                      id="image"
                      name="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>
                  {formData.imageUrl ? (
                    <div className="space-y-4">
                      <Image
                        src={formData.imageUrl || "/placeholder.svg"}
                        alt="Preview"
                        width={192}
                        height={192}
                        className="max-h-48 mx-auto rounded-lg shadow-md object-cover"
                        unoptimized
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, imageUrl: null }));
                          setImageFile(null);
                        }}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Remove Image
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                    </div>
                  )}
                </div>
              </div>
              {fieldErrors.imageUrl && (
                <p className="text-red-600 text-sm mt-2">{fieldErrors.imageUrl}</p>
              )}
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
                Creating...
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                Create Hero Section
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}