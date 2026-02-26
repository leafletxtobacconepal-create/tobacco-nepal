



"use client";
import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Pencil, ImageIcon } from "lucide-react";
import Image from "next/image";
import { HeroSection } from "@/app/types";
import HeroSectionForm from "../../../../components/admin/herosection/hero-sectionform";

export default function HeroSectionPage() {
  const router = useRouter();
  const [heroSections, setHeroSections] = useState<HeroSection[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingHeroSection, setEditingHeroSection] = useState<HeroSection | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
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
      const response = await fetch(`${apiUrl}/api/hero/section`, {
        method: "GET",
        headers: getAuthHeaders(),
         cache: 'no-store',
        credentials: "include",
      });

      if (response.status === 401) {
        setIsAuthenticated(false);
        router.push("/login");
        throw new Error("Session expired. Please log in again.");
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Hero Section API Error:", errorText);
        throw new Error(`Failed to fetch hero sections: ${response.statusText}`);
      }

      const data = await response.json();
      const sectionsArray = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
          ? data.data
          : data.data && typeof data.data === "object" && !Array.isArray(data.data)
            ? [data.data]
            : [];


      const validSections = sectionsArray
        .filter(
          (section: unknown): section is HeroSection =>
            typeof section === "object" &&
            section !== null &&
            "_id" in section &&
            "title" in section &&
            "subtitle" in section,
        )
        .map((section: HeroSection) => ({
          ...section,
          imageUrl: section.image?.secureUrl || section.imageUrl || "/placeholder.svg",
        }));

      setHeroSections(validSections);
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load hero sections. Please try again.");
      setHeroSections([]);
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
        setEditingHeroSection(undefined);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSubmit = useCallback(
    async (heroSection: HeroSection, imageFile?: File) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setIsLoading(true);
      const tempId = editingHeroSection ? heroSection._id : `temp-${Date.now()}`;
      const optimisticSection = { ...heroSection, _id: tempId };

      setHeroSections((prev) =>
        editingHeroSection
          ? prev.map((s) => (s._id === editingHeroSection._id ? optimisticSection : s))
          : [...prev, optimisticSection],
      );

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          throw new Error("API URL is not defined");
        }

        const formData = new FormData();
        formData.append("title", heroSection.title);
        formData.append("subtitle", heroSection.subtitle);
        if (imageFile) {
          formData.append("image", imageFile);
        } else if (editingHeroSection && heroSection.imageUrl && !heroSection.imageUrl.includes("placeholder")) {
          formData.append("imageUrl", heroSection.imageUrl);
        }

        const url = editingHeroSection
          ? `${apiUrl}/api/hero/section`
          : `${apiUrl}/api/hero/section`;
        const method = editingHeroSection ? "PATCH" : "POST";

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
          throw new Error(
            errorData.msg || `Failed to ${editingHeroSection ? "update" : "create"} hero section.`,
          );
        }

        await fetchData();
        toast.success(editingHeroSection ? "Hero section updated successfully!" : "Hero section created successfully!");
      } catch (err: unknown) {
        setHeroSections((prev) =>
          editingHeroSection
            ? prev.map((s) =>
                s._id === editingHeroSection._id
                  ? heroSections.find((orig) => orig._id === editingHeroSection._id) || s
                  : s,
              )
            : prev.filter((s) => s._id !== tempId),
        );
        setError(err instanceof Error ? err.message : "Failed to save hero section.");
      } finally {
        setIsLoading(false);
        setIsPopupOpen(false);
        setEditingHeroSection(undefined);
      }
    },
    [editingHeroSection, heroSections, fetchData, isAuthenticated, router],
  );

  const handleEdit = useCallback(
    (heroSection: HeroSection) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setEditingHeroSection(heroSection);
      setIsPopupOpen(true);
    },
    [isAuthenticated, router],
  );

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Hero Section Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Manage homepage hero banners and promotional content</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditingHeroSection(undefined);
                  setIsPopupOpen(true);
                }}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold cursor-pointer"
                disabled={isLoading}
                aria-label="Add new hero section"
              >
                <Plus className="h-5 w-5" />
                Add Hero Section
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-sm">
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

        {isLoading && (
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-lg">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Loading hero sections...</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Hero Sections Overview</h2>
            <p className="text-gray-600 text-sm mt-1">Manage your homepage hero banners and promotional content</p>
          </div>

          <div className="overflow-auto max-h-[700px]">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">Preview</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">Content</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading && heroSections.length === 0 &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <tr key={`skeleton-${i}`} className="animate-pulse">
                      <td className="p-4"><div className="h-[60px] w-[100px] bg-gray-200 rounded-xl" /></td>
                      <td className="p-4">
                        <div className="h-5 bg-gray-200 rounded w-1/2 mb-2" />
                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                      </td>
                      <td className="p-4"><div className="h-8 bg-gray-200 rounded w-10 mx-auto" /></td>
                    </tr>
                  ))
                }
                {heroSections.map((section, index) => (
                  <tr
                    key={section._id || `temp-${Date.now()}-${index}`}
                    className="hover:bg-blue-50/50 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4">
                      <div className="relative">
                        {section.imageUrl ? (
                          <Image
                            src={section.imageUrl || "/placeholder.svg"}
                            alt={section.title}
                            width={100}
                            height={60}
                            className="rounded-xl object-cover shadow-md border-2 border-gray-100 group-hover:border-blue-200 transition-all duration-200"
                            unoptimized
                          />
                        ) : (
                          <div className="w-[100px] h-[60px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-500 text-xs font-medium shadow-md">
                            No Image
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="text-lg font-semibold text-gray-900">{section.title}</p>
                        <p className="text-gray-600 mt-1">{section.subtitle}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(section)}
                          className="p-2 text-blue-600 hover:text-blue-800 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Edit hero section"
                          aria-label={`Edit ${section.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {heroSections.length === 0 && !isLoading && (
              <div className="text-center py-16">
                <ImageIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No hero sections found</h3>
                <p className="text-gray-500 mb-6">Create your first hero section to showcase on your homepage.</p>
                <button
                  onClick={() => {
                    setEditingHeroSection(undefined);
                    setIsPopupOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                >
                  <Plus className="h-5 w-5" />
                  Create Hero Section
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <HeroSectionForm
        isOpen={isPopupOpen}
        onClose={() => {
          setIsPopupOpen(false);
          setEditingHeroSection(undefined);
        }}
        onSubmit={handleSubmit}
        initialHeroSection={editingHeroSection}
        isLoading={isLoading}
      />
    </div>
  );
}