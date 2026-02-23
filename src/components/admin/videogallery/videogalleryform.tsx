"use client";

import { useState, useCallback, useEffect } from "react";
import type React from "react";
import { Loader2, Plus, X } from "lucide-react";
import type { VideoItem } from "../../../../types";

interface VideoGalleryFormProps {
  isOpen: boolean;
  initialVideoGalleryItem?: VideoItem;
  onSubmit: (formData: FormData) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function VideoGalleryForm({
  isOpen,
  initialVideoGalleryItem,
  onSubmit,
  onClose,
  isLoading,
}: VideoGalleryFormProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [title, setTitle] = useState(initialVideoGalleryItem?.title || "");
  const [description, setDescription] = useState(initialVideoGalleryItem?.description || "");
  const [isFeatured, setIsFeatured] = useState(initialVideoGalleryItem?.isFeatured || false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (isOpen) {
      setVideoFile(null);
      setTitle(initialVideoGalleryItem?.title || "");
      setDescription(initialVideoGalleryItem?.description || "");
      setIsFeatured(initialVideoGalleryItem?.isFeatured || false);
      setError(null);
      setFieldErrors({});
    }
  }, [isOpen, initialVideoGalleryItem]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVideoFile(e.target.files[0]);
      setFieldErrors((prev) => ({ ...prev, video: "" }));
    }
  }, []);

  const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    setFieldErrors((prev) => ({ ...prev, title: "" }));
  }, []);

  const handleDescriptionChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
    setFieldErrors((prev) => ({ ...prev, description: "" }));
  }, []);

  const handleIsFeaturedChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setIsFeatured(e.target.checked);
  }, []);

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {};

    if (!initialVideoGalleryItem && !videoFile) {
      errors.video = "Video file is required for new uploads.";
    }

    if (!title.trim()) {
      errors.title = "Title is required.";
    }
    if (!description.trim()) {
      errors.description = "Description is required.";
    }
    return errors;
  }, [videoFile, title, description, initialVideoGalleryItem]);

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
      if (videoFile) {
        formData.append("video", videoFile);
      }
      formData.append("title", title);
      formData.append("description", description);
      formData.append("isFeatured", String(isFeatured));

      try {
        await onSubmit(formData);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : "Failed to save video.";
        console.error("Form submission error:", err);
        setError(errorMessage);
      }
    },
    [videoFile, title, description, isFeatured, onSubmit, validateForm],
  );

  if (!isOpen) return null;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            {initialVideoGalleryItem ? "Edit Video" : "Add New Video"}
          </h2>
          <p className="text-gray-600 mt-2">
            {initialVideoGalleryItem ? "Update video details in the gallery" : "Upload a new video to the gallery"}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer"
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
              <label htmlFor="video" className="block text-sm font-semibold text-gray-700 mb-3">
                Video File
              </label>
              <input
                id="video"
                name="video"
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                required={!initialVideoGalleryItem}
              />
              {fieldErrors.video && <p className="text-red-600 text-sm mt-2">{fieldErrors.video}</p>}
              {initialVideoGalleryItem && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Current Video:</p>
                  <video
                    src={initialVideoGalleryItem.video.secureUrl}
                    controls
                    className="w-full rounded-xl shadow-sm"
                    style={{ maxHeight: "200px" }}
                  />
                </div>
              )}
            </div>
            <div>
              <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
                Title *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={title}
                onChange={handleTitleChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter video title"
                required
              />
              {fieldErrors.title && <p className="text-red-600 text-sm mt-2">{fieldErrors.title}</p>}
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-3">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={description}
                onChange={handleDescriptionChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter video description"
                rows={4}
                required
              />
              {fieldErrors.description && <p className="text-red-600 text-sm mt-2">{fieldErrors.description}</p>}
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
                {initialVideoGalleryItem ? "Updating..." : "Uploading..."}
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                {initialVideoGalleryItem ? "Update Video" : "Upload Video"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}