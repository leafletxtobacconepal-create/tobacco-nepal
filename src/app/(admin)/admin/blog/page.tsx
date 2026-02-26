
"use client";


import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Pencil, Trash2, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Blog } from "../../../../../types";
import BlogForm from "../../../../components/admin/blog/blogform";
import DeleteConfirmModal from "../../../../components/admin/blog/DeleteConfirmModal";

export default function BlogPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalBlogs, setTotalBlogs] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
  });

  const fetchData = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blog?page=${page}&limit=${limit}`, {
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
        console.error("Blog API Error:", await response.text());
        throw new Error(`Failed to fetch blogs: ${response.statusText}`);
      }

      const blogData = await response.json();
      const adjustedBlogs = Array.isArray(blogData.data)
        ? blogData.data
        : Array.isArray(blogData)
          ? blogData
          : [];
      setBlogs(
        adjustedBlogs
          .filter((b: Blog) => b._id)
          .map((b: Blog) => ({
            ...b,
            coverImage: b.coverImage || { publicId: "fallback", secure_url: "/images/fallback.jpg" },
            images: b.images && b.images.length > 0 ? b.images : [],
          }))
      );
      setTotalBlogs(blogData.pagination?.totalItems || adjustedBlogs.length);
      setTotalPages(blogData.pagination?.totalPages || 1);
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load blogs. Please try again.");
      setBlogs([]);
      setTotalBlogs(0);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, isAuthenticated, router]);

  useEffect(() => {
    setIsAuthenticated(true);
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPopupOpen(false);
        setEditingBlog(undefined);
        setDeleteConfirmId(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSubmit = useCallback(
    async (blog: Blog & { coverImageFile?: File; imageFiles?: File[]; imagesToDelete?: string[] }) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setIsLoading(true);
      const tempId = editingBlog ? blog._id : `temp-${Date.now()}`;
      const optimisticBlog = {
        ...blog,
        _id: tempId,
        coverImage: blog.coverImage || { publicId: "fallback", secure_url: "/images/fallback.jpg" },
        images: blog.images || [],
      };

      setBlogs((prev) =>
        editingBlog ? prev.map((b) => (b._id === editingBlog._id ? optimisticBlog : b)) : [...prev, optimisticBlog]
      );

      try {
        const url = editingBlog ? `${process.env.NEXT_PUBLIC_API_URL}/api/blog/${editingBlog._id}` : `${process.env.NEXT_PUBLIC_API_URL}/api/blog`;
        const method = editingBlog ? "PUT" : "POST";

        const formData = new FormData();
        formData.append("title", blog.title);
        if (editingBlog) {
          formData.append("subtitle", blog.subtitle || "");
        } else {
          if (blog.subtitle?.trim()) {
            formData.append("subtitle", blog.subtitle);
          }
        }
        formData.append("content", blog.content);
        if (blog.coverImageFile) {
          formData.append("coverImage", blog.coverImageFile);
        }
        blog.imageFiles?.forEach((file) => {
          formData.append("images", file);
        });
        if (blog.imagesToDelete?.length) {
          formData.append("imagesToDelete", JSON.stringify(blog.imagesToDelete));
        }
        if (!blog.imageFiles?.length && blog.images?.length) {
          formData.append("existingImages", JSON.stringify(blog.images));
        }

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
          throw new Error(errorData.msg || `Failed to ${editingBlog ? "update" : "save"} blog.`);
        }

        if (!editingBlog) {
          const newTotalBlogs = totalBlogs + 1;
          const newTotalPages = Math.ceil(newTotalBlogs / limit);
          setTotalPages(newTotalPages);
          const newPage = Math.ceil(newTotalBlogs / limit);
          setPage(newPage);
        }

        await fetchData();
        toast.success(editingBlog ? "Blog updated successfully!" : "Blog created successfully!");
      } catch (err: unknown) {
        console.error("Submit Error:", err);
        setBlogs((prev) =>
          editingBlog ? prev.map((b) => (b._id === editingBlog._id ? editingBlog : b)) : prev.filter((b) => b._id !== tempId)
        );
        setError(err instanceof Error ? err.message : "Failed to save blog.");
      } finally {
        setIsLoading(false);
        setIsPopupOpen(false);
        setEditingBlog(undefined);
      }
    },
    [editingBlog, fetchData, limit, totalBlogs, isAuthenticated, router]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }

      const deletedBlog = blogs.find((b) => b._id === id);
      if (!deletedBlog) return;

      try {
        setIsLoading(true);

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blog/${id}`, {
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
          throw new Error(errorData.msg || "Failed to delete blog.");
        }

        setBlogs((prev) => prev.filter((b) => b._id !== id));
        setTotalBlogs((prev) => prev - 1);
        const newTotalPages = Math.ceil((totalBlogs - 1) / limit) || 1;
        setTotalPages(newTotalPages);

        if (page > newTotalPages) {
          setPage(newTotalPages);
        }

        setDeleteConfirmId(null);
        toast.success("Blog deleted successfully!");
        await fetchData();
      } catch (err: unknown) {
        console.error("Delete error:", err);
        setError(err instanceof Error ? err.message : "Failed to delete blog.");
      } finally {
        setIsLoading(false);
      }
    },
    [blogs, fetchData, page, limit, totalBlogs, isAuthenticated, router]
  );

  const handleEdit = useCallback(
    (blog: Blog) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setEditingBlog(blog);
      setIsPopupOpen(true);
    },
    [isAuthenticated, router]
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
                Blog Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Manage your blog posts</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditingBlog(undefined);
                  setIsPopupOpen(true);
                }}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold cursor-pointer"
                disabled={isLoading}
                aria-label="Add new blog"
              >
                <Plus className="h-5 w-5" />
                Add New Blog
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
              <span className="text-gray-700 font-medium">Loading blogs...</span>
            </div>
          </div>
        )}

        {/* Blogs Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden ">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Blog Posts</h2>
            <p className="text-gray-600 text-sm mt-1">Manage and monitor your blog content</p>
          </div>

          <div className="overflow-auto max-h-[700px]">
            <table className="w-full" role="grid" aria-label="Blog posts table">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[100px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Cover Image
                  </th>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[150px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Title
                  </th>
                  <th
                    className="p-2 text-left text-sm font-semibold text-gray-700 min-w-[200px]"
                    scope="col"
                    aria-sort="none"
                  >
                    Subtitle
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
                {isLoading && blogs.length === 0 &&
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={`skeleton-${i}`} className="animate-pulse">
                      <td className="p-2"><div className="h-[60px] w-[80px] bg-gray-200 rounded-xl" /></td>
                      <td className="p-2"><div className="h-4 bg-gray-200 rounded w-3/4" /></td>
                      <td className="p-2"><div className="h-4 bg-gray-200 rounded w-full" /></td>
                      <td className="p-2"><div className="h-8 bg-gray-200 rounded w-16 mx-auto" /></td>
                    </tr>
                  ))
                }
                {blogs.map((blog, index) => (
                  <tr
                    key={blog._id || `temp-${Date.now()}`}
                    className="hover:bg-blue-50/50 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                    role="row"
                  >
                    <td className="p-2" role="cell">
                      <div className="relative">
                        <Image
                          src={blog.coverImage?.secure_url || "/placeholder.svg"}
                          alt={blog.title}
                          width={80}
                          height={60}
                          className="rounded-xl object-cover shadow-md border-2 border-gray-100 group-hover:border-blue-200 transition-all duration-200"
                          unoptimized
                        />
                      </div>
                    </td>
                    <td className="p-2" role="cell">
                      <h3 className="font-semibold text-gray-900 text-base leading-tight">{blog.title}</h3>
                    </td>
                    <td className="p-2" role="cell">
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 max-w-[200px]">
                        {blog.subtitle || "—"}
                      </p>
                    </td>
                    <td className="p-2 text-center" role="cell">
                      <div className="flex gap-1 justify-center items-center">
                        <button
                          onClick={() => handleEdit(blog)}
                          className="p-1 text-blue-600 hover:text-blue-800 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Edit blog"
                          aria-label={`Edit ${blog.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(blog._id)}
                          className="p-1 text-red-600 hover:text-red-800 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Delete blog"
                          aria-label={`Delete ${blog.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {blogs.length === 0 && !isLoading && (
              <div className="text-center py-16 bg-white">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No blogs found</h3>
                <p className="text-gray-500 mb-6">Get started by adding your first blog post.</p>
                <button
                  onClick={() => {
                    setEditingBlog(undefined);
                    setIsPopupOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                >
                  <Plus className="h-5 w-5" />
                  Add Your First Blog
                </button>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <span className="text-sm text-gray-700">
                  Showing {(page - 1) * limit + 1} to {Math.min(page * limit, totalBlogs)} of {totalBlogs} blogs
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">Blogs per page:</span>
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

      {/* Modals */}
      <BlogForm
        isOpen={isPopupOpen}
        onClose={() => {
          setIsPopupOpen(false);
          setEditingBlog(undefined);
        }}
        onSubmit={handleSubmit}
        initialBlog={editingBlog}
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