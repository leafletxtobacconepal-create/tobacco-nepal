

"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Pencil, CheckSquare, XCircle, Trash2 } from "lucide-react";
import type { VideoItem } from "../../../../../types";
import VideoGalleryForm from "../../../../../components/admin/videogallery/videogalleryform";

export default function VideoGalleryPage() {
  const router = useRouter();
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoItem | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    accept: "application/json",
  });

  const fetchData = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    setError(null);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) {
        throw new Error("API URL is not defined");
      }
      const response = await fetch(`${apiUrl}/api/video`, {
        method: "GET",
        headers: getAuthHeaders(),
        next: { revalidate: 60 },
        credentials: "include",
      });

      if (response.status === 401) {
        setIsAuthenticated(false);
        router.push("/login");
        throw new Error("Session expired. Please log in again.");
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Video Gallery API Error:", errorText);
        throw new Error(`Failed to fetch videos: ${response.statusText}`);
      }

      const data = await response.json();
      const videosArray = Array.isArray(data.data) ? data.data : [];
      const validVideos = videosArray.filter(
        (item: unknown): item is VideoItem =>
          typeof item === "object" &&
          item !== null &&
          "_id" in item &&
          "video" in item &&
          "title" in item &&
          "description" in item,
      );
      setVideos(validVideos);
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load videos. Please try again.");
      setVideos([]);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    setIsAuthenticated(true); // Assuming authentication is handled elsewhere
    fetchData();
  }, [router, fetchData]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [fetchData, isAuthenticated]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false);
        setEditingVideo(undefined);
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
        const isEditing = !!editingVideo;
        const url = isEditing ? `${apiUrl}/api/video/${editingVideo?._id}` : `${apiUrl}/api/video`;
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
            throw new Error(errorData.msg || "Video not found.");
          } else {
            throw new Error(errorData.msg || `Failed to ${isEditing ? "update" : "upload"} video: ${response.statusText}`);
          }
        }

        await fetchData();
        setIsPopupOpen(false);
        setEditingVideo(undefined);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : `Failed to ${editingVideo ? "update" : "save"} video.`);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router, editingVideo],
  );

  const handleEdit = useCallback(
    (videoItem: VideoItem) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setEditingVideo(videoItem);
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
      if (!confirm("Are you sure you want to delete this video? This action cannot be undone.")) {
        return;
      }
      setIsLoading(true);
      setError(null);

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          throw new Error("API URL is not defined");
        }
        const response = await fetch(`${apiUrl}/api/video/${id}`, {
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
            throw new Error(errorData.msg || "Video not found.");
          } else {
            throw new Error(errorData.msg || `Failed to delete video: ${response.statusText}`);
          }
        }

        await fetchData();
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to delete video.");
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, isAuthenticated, router],
  );

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      <div className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Video Gallery Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Manage your product and event videos</p>
            </div>
            <button
              onClick={() => {
                setEditingVideo(undefined);
                setIsPopupOpen(true);
                setError(null);
              }}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
              disabled={isLoading}
            >
              <Plus className="h-5 w-5" />
              Add New Video
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-md">
            <XCircle className="h-5 w-5 mr-3" />
            <span className="font-medium">{error}</span>
          </div>
        )}
        {isLoading && (
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-md">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Loading videos...</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Video Gallery</h2>
            <p className="text-gray-600 text-sm mt-1">Browse and manage all uploaded videos</p>
          </div>
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {videos.length > 0 ? (
                videos.map((videoItem, index) => (
                  <div
                    key={videoItem._id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 border border-gray-100"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="relative w-full h-0 pb-[56.25%] bg-gray-100 flex items-center justify-center overflow-hidden">
                      {videoItem.video?.secureUrl ? (
                        <video
                          src={videoItem.video.secureUrl}
                          className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                          muted
                          loop
                          autoPlay
                          playsInline
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                          <span className="text-gray-400">No Video</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5 space-y-3">
                      <p className="text-lg font-semibold text-gray-800 line-clamp-2">{videoItem.title}</p>
                      <p className="text-sm text-gray-500 line-clamp-2">{videoItem.description}</p>
                      {videoItem.isFeatured && (
                        <div className="flex items-center text-sm text-blue-600 font-medium">
                          <CheckSquare className="h-4 w-4 mr-1" />
                          <span>Featured</span>
                        </div>
                      )}
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(videoItem)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 hover:text-blue-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
                          disabled={isLoading}
                          title="Edit video details"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(videoItem._id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-red-600 bg-red-50 rounded-xl hover:bg-red-100 hover:text-red-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
                          disabled={isLoading}
                          title="Delete video"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                !isLoading && (
                  <div className="col-span-full flex items-center justify-center w-full py-12">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-gray-400 text-2xl">?</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-700 mb-3">No videos found in gallery</h3>
                      <p className="text-gray-500 mb-6">Get started by uploading your first video.</p>
                      <button
                        onClick={() => {
                          setEditingVideo(undefined);
                          setIsPopupOpen(true);
                          setError(null);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        <Plus className="h-5 w-5" />
                        Upload Your First Video
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-auto p-8 max-h-[90vh] overflow-y-auto">
            <VideoGalleryForm
              isOpen={isPopupOpen}
              onClose={() => {
                setIsPopupOpen(false);
                setEditingVideo(undefined);
                setError(null);
              }}
              onSubmit={handleSubmit}
              initialVideoGalleryItem={editingVideo}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
}