"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);

    return (
        <header className="bg-[#211f1b] relative z-50">
            <div className="p-4 max-w-[90%] m-auto flex items-center justify-between">
                <div>
                    <span className="text-[#eab308] font-bold text-2xl">Tobacco</span>
                    <span className="font-bold text-2xl text-[#965720]">World</span>
                </div>

                <nav className="text-white flex gap-5 relative">
                    <Link href="/">Home</Link>
                    <Link href="/product">Product</Link>
                    <Link href="/about">About</Link>
                    <Link href="/brands">Brands</Link>
                    <Link href="/blog">Blog</Link>

                    <div
                        className="relative group"
                        onMouseEnter={() => setIsGalleryOpen(true)}
                        onMouseLeave={() => setIsGalleryOpen(false)}
                    >
                        <button
                            onClick={() => setIsGalleryOpen(!isGalleryOpen)}
                            className="flex items-center gap-1 focus:outline-none"
                            aria-expanded={isGalleryOpen}
                            aria-controls="gallery-dropdown"
                        >
                            Gallery <ChevronDown size={13} />
                        </button>
                        <div
                            id="gallery-dropdown"
                            className={`absolute top-full left-0 mt-2 w-48 bg-[#211f1b] text-white shadow-lg rounded-md py-2 z-10 transition-opacity duration-200 ${isGalleryOpen ? "opacity-100 visible" : "opacity-0 invisible"
                                }`}
                        >
                            <Link
                                href="/photogallery"
                                className="block px-4 py-2 text-sm hover:bg-[#eab308] hover:text-[#211f1b]"
                                onClick={() => setIsGalleryOpen(false)}
                            >
                                Photo Gallery
                            </Link>
                            <Link
                                href="/videogallery"
                                className="block px-4 py-2 text-sm hover:bg-[#eab308] hover:text-[#211f1b]"
                                onClick={() => setIsGalleryOpen(false)}
                            >
                                Video Gallery
                            </Link>
                        </div>
                    </div>

                    <Link href="/contact">Contact</Link>
                    <Link href="/login">Login</Link>
                </nav>

                <div>
                    <button className="bg-[#eab308] px-8 py-2 rounded text-white font-bold">
                        <Link href="/contact">Inquire Now</Link>
                    </button>
                </div>
            </div>
        </header>
    );
}