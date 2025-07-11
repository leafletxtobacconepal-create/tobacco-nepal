"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Navbar() {

    return (
        <header className="bg-[#211f1b]">
            <div className="p-4 max-w-[90%] m-auto flex items-center justify-between">
                <div>
                    <span className="text-[#eab308] font-bold text-2xl">Tobacco</span>
                    <span className="font-bold text-2xl text-[#965720]">World</span>
                </div>

               
                <nav className="text-white flex gap-5">
                    <Link href="/">Home</Link>
                    <Link href="/product">Product</Link>
                    <Link href="/">Blog</Link>
                    <Link href="/">About</Link>
                     <Link href="/admin/product">Admin</Link>
                    <Link href="/admin/category">Category</Link>
                    <Link href="/admin/heroSection">HeroSection</Link>
                    <Link href="/admin/globalreach">Global Reach</Link>
                    <Link href="/" className=" flex items-baseline-last">
                        Gallery
                        <ChevronDown size={13} />
                    </Link>
                    <Link href="/">Export</Link>
                    <Link href="/">Contact</Link>
                </nav>

                <div>
                    <button className="bg-[#eab308] px-8 py-2 rounded text-white font-bold">Inquire Now</button>
                </div>
            </div>
        </header>
    );
}
