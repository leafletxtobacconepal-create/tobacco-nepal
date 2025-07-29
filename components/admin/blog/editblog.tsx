"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Loader2, Save, X } from "lucide-react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import ImageExtension from "@tiptap/extension-image";
import { Blog } from "../../../types";
import "./tiptap.css";

interface EditBlogProps {
  initialBlog: Blog;
  onSubmit: (blog: Blog & { coverImageFile?: File; imageFiles?: File[]; imagesToDelete?: string[] }) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function EditBlog({ initialBlog, onSubmit, onClose, isLoading }: EditBlogProps) {
  const [formData, setFormData] = useState<Blog & { coverImageFile?: File; imageFiles?: File[]; imagesToDelete?: string[] }>({
    ...initialBlog,
    images: initialBlog.images || [],
    imageFiles: [],
    imagesToDelete: [],
  });
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(initialBlog.coverImage.secure_url);
  const [newImagePreviews, setNewImagePreviews] = useState<Array<{ file: File; preview: string }>>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor && formData.content !== editor.getHTML()) {
      editor.commands.setContent(formData.content);
    }
  }, [editor, formData.content]);

  useEffect(() => {
    return () => {
      if (coverImagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(coverImagePreview);
      }
      newImagePreviews.forEach(({ preview }) => {
        if (preview.startsWith("blob:")) {
          URL.revokeObjectURL(preview);
        }
      });
    };
  }, [coverImagePreview, newImagePreviews]);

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
      const newFiles = Array.from(files);
      const totalImages = (formData.images?.length || 0) + newImagePreviews.length + newFiles.length;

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

      if (totalImages > 5) {
        setFieldErrors((prev) => ({ ...prev, images: "Maximum 5 images allowed." }));
        return;
      }

      const newPreviews = newFiles.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

      setNewImagePreviews((prev) => [...prev, ...newPreviews]);
      setFormData((prev) => ({
        ...prev,
        imageFiles: [...(prev.imageFiles || []), ...newFiles],
      }));
      setFieldErrors((prev) => ({ ...prev, images: "" }));
    }
  }, [formData.images, newImagePreviews.length]);

  const handleRemoveExistingImage = useCallback((index: number) => {
    setFormData((prev) => {
      const imageToRemove = prev.images?.[index];
      if (!imageToRemove) return prev;

      const newImages = prev.images?.filter((_, i) => i !== index) || [];
      const newImagesToDelete = [...(prev.imagesToDelete || [])];
      if (imageToRemove.publicId && !imageToRemove.publicId.startsWith("temp-")) {
        newImagesToDelete.push(imageToRemove.publicId);
      }

      return {
        ...prev,
        images: newImages,
        imagesToDelete: newImagesToDelete,
      };
    });
  }, []);

  const handleRemoveNewImage = useCallback((index: number) => {
    setNewImagePreviews((prev) => {
      const previewToRemove = prev[index];
      if (previewToRemove?.preview.startsWith("blob:")) {
        URL.revokeObjectURL(previewToRemove.preview);
      }
      return prev.filter((_, i) => i !== index);
    });

    setFormData((prev) => ({
      ...prev,
      imageFiles: prev.imageFiles?.filter((_, i) => i !== index) || [],
    }));
  }, []);

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {};
    if (!formData.title) errors.title = "Blog title is required.";
    if (!formData.subtitle) errors.subtitle = "Subtitle is required.";
    if (!formData.content || formData.content === "<p></p>") errors.content = "Content is required.";
    const totalImages = (formData.images?.length || 0) + newImagePreviews.length;
    if (totalImages > 5) {
      errors.images = "Maximum 5 images allowed.";
    }
    return errors;
  }, [formData, newImagePreviews.length]);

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
        await onSubmit(formData);
        onClose();
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to update blog.");
      }
    },
    [formData, onSubmit, onClose, validateForm]
  );

  const totalImages = (formData.images?.length || 0) + newImagePreviews.length;

  if (!isClient || !editor) return null;

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Edit Blog
          </h2>
          <p className="text-gray-600 mt-2">Update blog post details and images</p>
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

            <div className="mb-4">
              <label className="block font-medium mb-1">Content *</label>
              {editor && <EditorContent editor={editor} />}
              {fieldErrors.content && (
                <p className="text-red-500 text-sm mt-1">{fieldErrors.content}</p>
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
                Cover Image (JPEG/PNG/GIF, 5MB max)
              </label>
              <input
                id="coverImage"
                name="coverImage"
                type="file"
                accept="image/jpeg,image/png,image/gif"
                onChange={handleCoverImageChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                aria-describedby={fieldErrors.coverImage ? "coverImage-error" : "coverImage-description"}
              />
              <p id="coverImage-description" className="text-sm text-gray-500 mt-2">
                Upload a new cover image to replace the existing one (JPEG, PNG, or GIF, max 5MB).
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

            {formData.images && formData.images.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Current Images</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
                  {formData.images.map((image, index) => (
               <div key={image._id || image.publicId || image.secure_url || index} className="relative">
                      <Image
                        src={image.secure_url}
                        alt={`Current blog image ${index + 1}`}
                        width={150}
                        height={96}
                        className="rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveExistingImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-all"
                        aria-label={`Remove current image ${index + 1}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {newImagePreviews.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">New Images to Upload</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
                  {newImagePreviews.map((imagePreview, index) => (
                    <div key={index} className="relative">
                      <Image
                        src={imagePreview.preview}
                        alt={`New image preview ${index + 1}`}
                        width={150}
                        height={96}
                        className="rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveNewImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-all"
                        aria-label={`Remove new image ${index + 1}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label htmlFor="images" className="block text-sm font-semibold text-gray-700 mb-3">
                Add More Images (Max 5 total, JPEG/PNG/GIF, 5MB each)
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
                disabled={totalImages >= 5}
              />
              <p id="images-description" className="text-sm text-gray-500 mt-2">
                {totalImages >= 5
                  ? "Maximum number of images reached (5/5)"
                  : `Add up to ${5 - totalImages} more images (JPEG, PNG, or GIF, max 5MB each). Current: ${totalImages}/5`}
              </p>
              {fieldErrors.images && (
                <p id="images-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.images}
                </p>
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
            aria-label="Cancel editing blog"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
            disabled={isLoading}
            aria-label="Update blog"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Update Blog
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}