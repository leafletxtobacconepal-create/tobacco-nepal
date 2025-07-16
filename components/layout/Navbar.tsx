"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
// import { useState } from "react";

export default function Navbar() {
    // const [isAdminOpen, setIsAdminOpen] = useState(false);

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
