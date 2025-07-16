"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
// import { useState } from "react";

export default function Navbar() {
    // const [isAdminOpen, setIsAdminOpen] = useState(false);

    return (
        <header className="bg-[#211f1b] relative">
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

                    {/* Admin dropdown */}
                    {/* <div className="relative">
                        <button
                            className="flex items-center gap-1"
                            onClick={() => setIsAdminOpen(!isAdminOpen)}
                        >
                            Admin
                            <ChevronDown size={16} />
                        </button>

                        {isAdminOpen && (
                            <div className="absolute top-full left-0 bg-[#211f1b] border border-gray-700 mt-2 rounded shadow-md z-50 flex flex-col">
                                <Link
                                    href="/admin/product"
                                    className="px-4 py-2 hover:bg-[#2e2c28]"
                                    onClick={() => setIsAdminOpen(false)}
                                >
                                    Product
                                </Link>
                                <Link
                                    href="/admin/category"
                                    className="px-4 py-2 hover:bg-[#2e2c28]"
                                    onClick={() => setIsAdminOpen(false)}
                                >
                                    Category
                                </Link>
                                <Link
                                    href="/admin/hero-section"
                                    className="px-4 py-2 hover:bg-[#2e2c28]"
                                    onClick={() => setIsAdminOpen(false)}
                                >Hero section
                                </Link>
                                <Link
                                    href="/admin/global-reach"
                                    className="px-4 py-2 hover:bg-[#2e2c28]"
                                    onClick={() => setIsAdminOpen(false)}
                                >Global Reach
                                </Link>

                                <Link
                                    href="/admin/login"
                                    className="px-4 py-2 hover:bg-[#2e2c28]"
                                    onClick={() => setIsAdminOpen(false)}
                                >Login
                                </Link>
                            </div>
                        )}
                    </div> */}

                    <Link href="/photogallery" className="flex items-center gap-1">
                        Gallery <ChevronDown size={13} />
                    </Link>
                    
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
