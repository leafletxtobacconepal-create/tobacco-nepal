"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleGallery = () => setIsGalleryOpen(!isGalleryOpen);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/product", label: "Product" },
    { href: "/about", label: "About" },
    { href: "/brands", label: "Brands" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  const galleryItems = [
    { href: "/photogallery", label: "Photo Gallery" },
    { href: "/video-gallery", label: "Video Gallery" },
  ];

  return (
    <header className="bg-[#211f1b] relative z-50">
      <div className="p-4 max-w-[90%] mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <span className="text-[#eab308] font-bold text-2xl">Tobacco</span>
            <span className="font-bold text-2xl text-[#965720]">World</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex text-white items-center gap-6">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm hover:text-[#eab308] transition-colors duration-200 relative ${
                pathname === item.href
                  ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#eab308]"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Gallery Dropdown */}
          <div className="relative">
            <button
              onClick={toggleGallery}
              className={`flex items-center gap-1 text-sm hover:text-[#eab308] transition-colors duration-200 focus:outline-none relative ${
                galleryItems.some((item) => pathname === item.href)
                  ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#eab308]"
                  : ""
              }`}
              aria-expanded={isGalleryOpen}
              aria-controls="gallery-dropdown"
            >
              Gallery <ChevronDown size={13} className={`${isGalleryOpen ? "rotate-180" : ""} transition-transform duration-200`} />
            </button>
            <div
              id="gallery-dropdown"
              className={`absolute top-full left-0 mt-4 w-48 bg-[#211f1b] text-white shadow-lg rounded-lg border border-[#eab308]/20 p-2 z-10 transition-all duration-200 ease-in-out ${
                isGalleryOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              {galleryItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-2 text-sm rounded-md hover:bg-[#eab308] hover:text-[#211f1b] transition-colors duration-200 ${
                    pathname === item.href ? "bg-[#eab308] text-[#211f1b]" : ""
                  }`}
                  onClick={() => setIsGalleryOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contact"
            className={`text-sm hover:text-[#eab308] transition-colors duration-200 relative ${
              pathname === "/contact"
                ? "after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#eab308]"
                : ""
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Inquire Button (Desktop) */}
        <div className="hidden lg:block">
          <button
            className={`bg-[#eab308] px-6 py-2 rounded text-[#211f1b] font-bold hover:bg-[#d4a007] transition-colors duration-200 ${
              pathname === "/contact" ? "ring-2 ring-[#eab308]" : ""
            }`}
          >
            <Link href="/contact">Inquire Now</Link>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav
        className={`lg:hidden bg-[#211f1b] overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="max-w-[90%] mx-auto py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-white text-lg hover:text-[#eab308] transition-colors duration-200 relative ${
                pathname === item.href
                  ? "after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[2px] after:bg-[#eab308]"
                  : ""
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="relative">
            <button
              onClick={toggleGallery}
              className={`flex items-center gap-1 text-white text-lg hover:text-[#eab308] transition-colors duration-200 focus:outline-none relative ${
                galleryItems.some((item) => pathname === item.href)
                  ? "after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-[2px] after:bg-[#eab308]"
                  : ""
              }`}
              aria-expanded={isGalleryOpen}
              aria-controls="gallery-dropdown-mobile"
            >
              Gallery <ChevronDown size={13} className={`${isGalleryOpen ? "rotate-180" : ""} transition-transform duration-200`} />
            </button>
            <div
              id="gallery-dropdown-mobile"
              className={`mt-2 flex flex-col gap-2 pl-4 transition-all duration-200 ease-in-out ${
                isGalleryOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
              }`}
            >
              {galleryItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-white text-sm hover:text-[#eab308] transition-colors duration-200 ${
                    pathname === item.href ? "text-[#eab308]" : ""
                  }`}
                  onClick={() => {
                    setIsGalleryOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <button
            className={`bg-[#eab308] px-6 py-2 rounded text-[#211f1b] font-bold text-left hover:bg-[#d4a007] transition-colors duration-200 ${
              pathname === "/contact" ? "ring-2 ring-[#eab308]" : ""
            }`}
          >
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              Inquire Now
            </Link>
          </button>
        </div>
      </nav>
    </header>
  );
}