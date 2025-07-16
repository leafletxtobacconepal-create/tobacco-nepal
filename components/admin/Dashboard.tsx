"use client";
import { useState, useEffect } from "react";
import { Loader2, FolderOpen, Globe, ImageIcon } from "lucide-react";

interface DashboardStats {
  totalCategories: number;
  totalProducts: number;
  globalReachCountries: number;
  heroSections: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCategories: 0,
    totalProducts: 0,
    globalReachCountries: 0,
    heroSections: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) throw new Error("API URL is not defined");

        // Example API calls (adjust endpoints based on your backend)
        const [categoriesRes, productsRes, globalReachRes, heroSectionsRes] = await Promise.all([
          fetch(`${apiUrl}/api/category`, { cache: "no-store" }),
          fetch(`${apiUrl}/api/product`, { cache: "no-store" }),
          fetch(`${apiUrl}/api/global-reach`, { cache: "no-store" }),
          fetch(`${apiUrl}/api/hero-section`, { cache: "no-store" }),
        ]);

        if (!categoriesRes.ok || !productsRes.ok || !globalReachRes.ok || !heroSectionsRes.ok) {
          throw new Error("Failed to fetch dashboard stats");
        }

        const [categoriesData, productsData, globalReachData, heroSectionsData] = await Promise.all([
          categoriesRes.json(),
          productsRes.json(),
          globalReachRes.json(),
          heroSectionsRes.json(),
        ]);

        setStats({
          totalCategories: Array.isArray(categoriesData) ? categoriesData.length : categoriesData.data?.length || 0,
          totalProducts: Array.isArray(productsData) ? productsData.length : productsData.data?.length || 0,
          globalReachCountries: Array.isArray(globalReachData)
            ? globalReachData.length
            : globalReachData.data?.length || 0,
          heroSections: Array.isArray(heroSectionsData) ? heroSectionsData.length : heroSectionsData.data?.length || 0,
        });
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load dashboard data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Overview of your platform&apos;s management</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center shadow-sm">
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

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-lg">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Loading dashboard...</span>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FolderOpen className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
                <p className="text-2xl font-bold text-blue-600">{stats.totalCategories}</p>
                <p className="text-sm text-gray-500">Total categories</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <FolderOpen className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Products</h3>
                <p className="text-2xl font-bold text-green-600">{stats.totalProducts}</p>
                <p className="text-sm text-gray-500">Total products</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Globe className="h-8 w-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Global Reach</h3>
                <p className="text-2xl font-bold text-purple-600">{stats.globalReachCountries}</p>
                <p className="text-sm text-gray-500">Countries served</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 flex items-center gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <ImageIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Hero Sections</h3>
                <p className="text-2xl font-bold text-yellow-600">{stats.heroSections}</p>
                <p className="text-sm text-gray-500">Active hero sections</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}