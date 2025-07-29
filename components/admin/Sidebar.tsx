"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X, FolderOpen, Globe, ImageIcon, LayoutDashboard, LogOut, ImageDown, Tag, VideoIcon, BaggageClaim } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/logout`, { method: "POST", credentials: "include" });
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };


  const navItems = [
    {
      href: "/admin/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      href: "/admin/product",
      label: "Product",
      icon: <BaggageClaim className="h-5 w-5" />,
    },
    {
      href: "/admin/category",
      label: "Category",
      icon: <FolderOpen className="h-5 w-5" />,
    },
    {
      href: "/admin/hero-section",
      label: "Hero Section",
      icon: <ImageIcon className="h-5 w-5" />,
    },
    {
      href: "/admin/global-reach",
      label: "Global Reach",
      icon: <Globe className="h-5 w-5" />,
    },
    {
      href: "/admin/videogallery",
      label: "Video Gallery ",
      icon: <VideoIcon className="h-5 w-5" />,
    },
    {
      href: "/admin/imagegallery",
      label: "Photo Gallery ",
      icon: <ImageDown className="h-5 w-5" />,
    },
    {
      href: "/admin/brands",
      label: "Brand Management ",
      icon: <Tag className="h-5 w-5" />,
    },
    {
      href: "/admin/blog",
      label: "Brand Management ",
      icon: <Tag className="h-5 w-5" />,
    },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden  top-4 left-4 z-50 p-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-xl border-r border-gray-200 transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
          } lg:static lg:w-64 lg:min-h-screen`}
      >
        {/* <div className="flex flex-col h-full justify-between"> */}
        <div className="flex flex-col h-screen gap-4">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
              TobaccoWorld Admin
            </h2>
            <p className="text-gray-600 text-sm mt-1">Manage your platform</p>
          </div>

          <nav className="p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 p-3 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 ${pathname === item.href ? "bg-blue-100 text-blue-600 font-semibold" : ""
                      }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full p-3 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-all duration-200"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
}