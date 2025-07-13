"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { LogOut, Users, Package, BarChart3, Settings } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("adminToken")
    if (!token) {
      router.push("/admin/login")
      return
    }
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    router.push("/admin/login")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-[#EAB308] text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">
              <span className="text-[#EAB308]">Admin</span>
              <span className="text-white"> Dashboard</span>
            </h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Stats Cards */}
          <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#EAB308]/20 rounded-lg">
                <Package className="w-6 h-6 text-[#EAB308]" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total Products</p>
                <p className="text-2xl font-bold text-white">1,234</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#D2863C]/20 rounded-lg">
                <Users className="w-6 h-6 text-[#D2863C]" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total Users</p>
                <p className="text-2xl font-bold text-white">5,678</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#BE6B22]/20 rounded-lg">
                <BarChart3 className="w-6 h-6 text-[#BE6B22]" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Monthly Sales</p>
                <p className="text-2xl font-bold text-white">$12,345</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-xl p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#EAB308]/20 rounded-lg">
                <Settings className="w-6 h-6 text-[#EAB308]" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Active Orders</p>
                <p className="text-2xl font-bold text-white">89</p>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-[#EAB308] mb-4">Welcome to Admin Dashboard</h2>
          <p className="text-gray-300 text-lg">
            You have successfully logged in to the UcchaHimal Product admin panel.
          </p>
        </div>
      </main>
    </div>
  )
}
