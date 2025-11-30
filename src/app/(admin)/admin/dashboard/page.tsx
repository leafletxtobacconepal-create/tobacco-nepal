"use client";
import { FolderOpen, Package, Globe, ImageIcon } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="p-6 lg:p-10 bg-gray-100 min-h-screen">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to Tobacco Nepal Admin</h1>
          <p className="text-gray-600 mt-2">Manage your products, categories, hero sections, and global reach from here.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <Package className="h-8 w-8 text-blue-600" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Products</h3>
                <p className="text-gray-600">Manage your product catalog</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <FolderOpen className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Categories</h3>
                <p className="text-gray-600">Organize your products</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <ImageIcon className="h-8 w-8 text-purple-600" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Hero Section</h3>
                <p className="text-gray-600">Customize your homepage</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <Globe className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Global Reach</h3>
                <p className="text-gray-600">Expand your market</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <a
              href="/admin/product"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add New Product
            </a>
            <a
              href="/admin/category"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Create Category
            </a>
            <a
              href="/admin/hero-section"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Update Hero Section
            </a>
            <a
              href="/admin/global-reach"
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Manage Global Reach
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}