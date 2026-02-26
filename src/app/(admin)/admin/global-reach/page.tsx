"use client";
import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Pencil, Globe, Users, Calendar, TrendingUp } from "lucide-react";
import { GlobalReach } from "@/app/types";
import GlobalReachForm from "../../../../components/admin/globalReach/globalreachform";


export default function GlobalReachPage() {
  const router = useRouter();
  const [globalReachStats, setGlobalReachStats] = useState<GlobalReach[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [editingGlobalReach, setEditingGlobalReach] = useState<GlobalReach | undefined>(undefined);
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
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/global/reach/stats`, {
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
        console.error("Global Reach API Error:", errorText);
        throw new Error(`Failed to fetch global reach stats: ${response.statusText}`);
      }

      const data = await response.json();
      const statsArray = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : [];

      const validStats = statsArray.filter(
        (stat: unknown): stat is GlobalReach =>
          typeof stat === "object" && stat !== null && "_id" in stat && "countriesServed" in stat,
      );

      setGlobalReachStats(validStats);
    } catch (err: unknown) {
      console.error("Fetch Data Error:", err);
      setError(err instanceof Error ? err.message : "Failed to load global reach statistics. Please try again.");
      setGlobalReachStats([]);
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
        setEditingGlobalReach(undefined);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSubmit = useCallback(
    async (globalReach: GlobalReach) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setIsLoading(true);
      const tempId = editingGlobalReach ? globalReach._id : `temp-${Date.now()}`;
      const optimisticGlobalReach = { ...globalReach, _id: tempId };

      setGlobalReachStats((prev) =>
        editingGlobalReach
          ? prev.map((g) => (g._id === editingGlobalReach._id ? optimisticGlobalReach : g))
          : [...prev, optimisticGlobalReach],
      );

      try {
        const url = editingGlobalReach
          ? `${process.env.NEXT_PUBLIC_API_URL}/api/global/reach/stats`
          : `${process.env.NEXT_PUBLIC_API_URL}/api/global/reach/stats`;
        const method = editingGlobalReach ? "POST" : "POST";

        const response = await fetch(url, {
          method,
          headers: getAuthHeaders(),
          body: JSON.stringify({
            countriesServed: globalReach.countriesServed,
            continents: globalReach.continents,
            yearsOfExport: globalReach.yearsOfExport,
            globalPartnerships: globalReach.globalPartnerships,
          }),
          credentials: "include", // Include cookies in the request
        });

        if (response.status === 401) {
          setIsAuthenticated(false);
          router.push("/login");
          throw new Error("Session expired. Please log in again.");
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `Failed to ${editingGlobalReach ? "update" : "create"} global reach statistics.`);
        }

        await fetchData();
        toast.success(editingGlobalReach ? "Statistics updated successfully!" : "Statistics created successfully!");
      } catch (err: unknown) {
        setGlobalReachStats((prev) =>
          editingGlobalReach
            ? prev.map((g) => (g._id === editingGlobalReach._id ? editingGlobalReach : g))
            : prev.filter((g) => g._id !== tempId),
        );
        setError(err instanceof Error ? err.message : "Failed to save global reach statistics.");
      } finally {
        setIsLoading(false);
        setIsPopupOpen(false);
        setEditingGlobalReach(undefined);
      }
    },
    [editingGlobalReach, fetchData, isAuthenticated, router],
  );

  const handleEdit = useCallback(
    (globalReach: GlobalReach) => {
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }
      setEditingGlobalReach(globalReach);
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
                Global Reach Management
              </h1>
              <p className="text-gray-600 mt-2 text-lg">Track and manage your international presence and partnerships</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditingGlobalReach(undefined);
                  setIsPopupOpen(true);
                }}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold cursor-pointer"
                disabled={isLoading}
                aria-label="Add new global reach statistics"
              >
                <Plus className="h-5 w-5" />
                Add New Statistics
              </button>
              
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8">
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

        {isLoading && (
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-lg">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="text-gray-700 font-medium">Loading global reach statistics...</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Global Reach Statistics</h2>
            <p className="text-gray-600 text-sm mt-1">Track your international expansion and partnerships over time</p>
          </div>

          <div className="overflow-auto max-h-[700px]">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[150px]">Countries Served</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[120px]">Continents</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[150px]">Years of Export</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[150px]">Global Partnerships</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700 min-w-[120px]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {isLoading && globalReachStats.length === 0 &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <tr key={`skeleton-${i}`} className="animate-pulse">
                      <td className="p-4"><div className="h-10 bg-gray-200 rounded w-24" /></td>
                      <td className="p-4"><div className="h-10 bg-gray-200 rounded w-24" /></td>
                      <td className="p-4"><div className="h-10 bg-gray-200 rounded w-24" /></td>
                      <td className="p-4"><div className="h-10 bg-gray-200 rounded w-24" /></td>
                      <td className="p-4"><div className="h-8 bg-gray-200 rounded w-10 mx-auto" /></td>
                    </tr>
                  ))
                }
                {globalReachStats.map((stat, index) => (
                  <tr
                    key={stat._id}
                    className="hover:bg-blue-50/50 transition-all duration-200 group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Globe className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <span className="text-2xl font-bold text-blue-600">{stat.countriesServed}</span>
                          <p className="text-sm text-gray-500">countries</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <TrendingUp className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <span className="text-2xl font-bold text-purple-600">{stat.continents}</span>
                          <p className="text-sm text-gray-500">continents</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-yellow-100 rounded-lg">
                          <Calendar className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                          <span className="text-2xl font-bold text-yellow-600">{stat.yearsOfExport}</span>
                          <p className="text-sm text-gray-500">years</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <Users className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <span className="text-2xl font-bold text-green-600">{stat.globalPartnerships}</span>
                          <p className="text-sm text-gray-500">partnerships</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(stat)}
                          className="p-2 text-blue-600 hover:text-blue-800 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105 cursor-pointer"
                          disabled={isLoading}
                          title="Edit statistics"
                          aria-label="Edit global reach statistics"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {globalReachStats.length === 0 && !isLoading && (
              <div className="text-center py-16">
                <Globe className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No global reach statistics found</h3>
                <p className="text-gray-500 mb-6">Get started by adding your first global reach statistics.</p>
                <button
                  onClick={() => {
                    setEditingGlobalReach(undefined);
                    setIsPopupOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-semibold"
                >
                  <Plus className="h-5 w-5" />
                  Add Your First Statistics
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 p-8 max-h-[90vh] overflow-y-auto">
            <GlobalReachForm
              isOpen={isPopupOpen}
              onClose={() => {
                setIsPopupOpen(false);
                setEditingGlobalReach(undefined);
              }}
              onSubmit={handleSubmit}
              initialGlobalReach={editingGlobalReach}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
}