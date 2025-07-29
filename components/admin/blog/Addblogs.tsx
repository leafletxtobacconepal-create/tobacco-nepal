"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Loader2, Plus, X } from "lucide-react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";

import { Blog } from "../../../types";

interface AddBlogProps {
  onSubmit: (blog: Blog & { coverImageFile?: File; imageFiles?: File[] }) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function AddBlog({ onSubmit, onClose, isLoading }: AddBlogProps) {
  const [formData, setFormData] = useState<Blog & { coverImageFile?: File; imageFiles?: File[] }>({
    _id: "",
    title: "",
    subtitle: "",
    content: "",
    coverImage: { publicId: "", secure_url: "" },
    images: [],
    createdAt: "",
    updatedAt: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
      }),
      ImageExtension.configure({
        inline: true,
      }),
    ],
    content: formData.content,
    onUpdate: ({ editor }) => {
      setFormData((prev) => ({ ...prev, content: editor.getHTML() }));
      setFieldErrors((prev) => ({ ...prev, content: "" }));
    },
  });

  // Cleanup object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (coverImagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(coverImagePreview);
      }
      formData.images?.forEach((image) => {
        if (image.secure_url.startsWith("blob:")) {
          URL.revokeObjectURL(image.secure_url);
        }
      });
    };
  }, [coverImagePreview, formData.images]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  const handleCoverImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
      const maxFileSize = 5 * 1024 * 1024; // 5MB
      if (!validImageTypes.includes(file.type) || file.size > maxFileSize) {
        setFieldErrors((prev) => ({
          ...prev,
          coverImage: "Only JPEG, PNG, or GIF images up to 5MB are allowed.",
        }));
        return;
      }
      if (coverImagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(coverImagePreview);
      }
      setCoverImagePreview(URL.createObjectURL(file));
      setFormData((prev) => ({
        ...prev,
        coverImageFile: file,
        coverImage: { publicId: `temp-${Date.now()}`, secure_url: URL.createObjectURL(file) },
      }));
      setFieldErrors((prev) => ({ ...prev, coverImage: "" }));
    }
  }, [coverImagePreview]);

  const handleImageInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
      const maxFileSize = 5 * 1024 * 1024; // 5MB
      const newFiles = Array.from(files).slice(0, 5);

      const invalidFiles = newFiles.filter(
        (file) => !validImageTypes.includes(file.type) || file.size > maxFileSize
      );
      if (invalidFiles.length > 0) {
        setFieldErrors((prev) => ({
          ...prev,
          images: "Only JPEG, PNG, or GIF images up to 5MB are allowed.",
        }));
        return;
      }

      if (files.length > 5) {
        setFieldErrors((prev) => ({ ...prev, images: "Maximum 5 images allowed." }));
      } else {
        setFieldErrors((prev) => ({ ...prev, images: "" }));
      }

      formData.images?.forEach((image) => {
        if (image.secure_url.startsWith("blob:")) {
          URL.revokeObjectURL(image.secure_url);
        }
      });

      setFormData((prev) => ({
        ...prev,
        imageFiles: newFiles,
        images: newFiles.map((file) => ({
          publicId: `temp-${Date.now()}-${file.name}`,
          secure_url: URL.createObjectURL(file),
          _id: `temp-${Date.now()}-${file.name}`,
        })),
      }));
    }
  }, [formData.images]);

  const handleRemoveImage = useCallback((index: number) => {
    setFormData((prev) => {
      const newImages = prev.images?.filter((_, i) => i !== index) || [];
      const newImageFiles = prev.imageFiles?.filter((_, i) => i !== index) || [];
      if (prev.images?.[index]?.secure_url.startsWith("blob:")) {
        URL.revokeObjectURL(prev.images[index].secure_url);
      }
      return {
        ...prev,
        imageFiles: newImageFiles,
        images: newImages,
      };
    });
  }, []);

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {};
    if (!formData.title) errors.title = "Blog title is required.";
    if (!formData.subtitle) errors.subtitle = "Subtitle is required.";
    if (!formData.content || formData.content === "<p></p>") errors.content = "Content is required.";
    if (!formData.coverImageFile && !formData.coverImage.secure_url) {
      errors.coverImage = "Cover image is required.";
    }
    if (formData.imageFiles && formData.imageFiles.length > 5) {
      errors.images = "Maximum 5 images allowed.";
    }
    return errors;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }
      setError(null);
      setFieldErrors({});
      try {
        await onSubmit({ ...formData, _id: `temp-${Date.now()}` });
        setFormData({
          _id: "",
          title: "",
          subtitle: "",
          content: "",
          coverImage: { publicId: "", secure_url: "" },
          images: [],
          imageFiles: [],
          createdAt: "",
          updatedAt: "",
        });
        setCoverImagePreview(null);
        editor?.commands.setContent("");
        onClose();
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to save blog.");
      }
    },
    [formData, onSubmit, onClose, validateForm, editor]
  );

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Add New Blog
          </h2>
          <p className="text-gray-600 mt-2">Create a new blog post for your website</p>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
              Basic Information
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
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                required
                aria-describedby={fieldErrors.title ? "title-error" : undefined}
              />
              {fieldErrors.title && (
                <p id="title-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.title}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="subtitle" className="block text-sm font-semibold text-gray-700 mb-3">
                Subtitle *
              </label>
              <input
                id="subtitle"
                name="subtitle"
                type="text"
                value={formData.subtitle}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                required
                aria-describedby={fieldErrors.subtitle ? "subtitle-error" : undefined}
              />
              {fieldErrors.subtitle && (
                <p id="subtitle-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.subtitle}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-3">
                Content *
              </label>
              <div className="bg-white rounded-xl border border-gray-300 shadow-sm">
                <div className="tiptap-editor">
                  <EditorContent editor={editor} />
                </div>
              </div>
              {fieldErrors.content && (
                <p id="content-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.content}
                </p>
              )}
            </div>
          </div>

          {/* Images Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
              Images
            </h3>

            <div>
              <label htmlFor="coverImage" className="block text-sm font-semibold text-gray-700 mb-3">
                Cover Image * (JPEG/PNG/GIF, 5MB max)
              </label>
              <input
                id="coverImage"
                name="coverImage"
                type="file"
                accept="image/jpeg,image/png,image/gif"
                onChange={handleCoverImageChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                required
                aria-describedby={fieldErrors.coverImage ? "coverImage-error" : "coverImage-description"}
              />
              <p id="coverImage-description" className="text-sm text-gray-500 mt-2">
                Upload a high-quality cover image for your blog (JPEG, PNG, or GIF, max 5MB).
              </p>
              {fieldErrors.coverImage && (
                <p id="coverImage-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.coverImage}
                </p>
              )}
              {coverImagePreview && (
                <div className="mt-4">
                  <Image
                    src={coverImagePreview}
                    alt="Cover image preview"
                    width={150}
                    height={96}
                    className="rounded-lg object-cover"
                  />
                </div>
              )}
            </div>

            <div>
              <label htmlFor="images" className="block text-sm font-semibold text-gray-700 mb-3">
                Additional Images (Max 5, JPEG/PNG/GIF, 5MB each)
              </label>
              <input
                id="images"
                name="images"
                type="file"
                accept="image/jpeg,image/png,image/gif"
                multiple
                onChange={handleImageInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                aria-describedby={fieldErrors.images ? "images-error" : "images-description"}
              />
              <p id="images-description" className="text-sm text-gray-500 mt-2">
                Select up to 5 additional images for your blog (JPEG, PNG, or GIF, max 5MB each).
              </p>
              {fieldErrors.images && (
                <p id="images-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.images}
                </p>
              )}
              {formData.images && formData.images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-4">
                  {formData.images.map((image, index) => (
                    <div key={image._id} className="relative">
                      <Image
                        src={image.secure_url}
                        alt={`Preview ${index + 1}`}
                        width={150}
                        height={96}
                        className="rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-all"
                        aria-label={`Remove image ${index + 1}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm"
            disabled={isLoading}
            aria-label="Cancel adding blog"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
            disabled={isLoading}
            aria-label="Add blog"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                Add Blog
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}