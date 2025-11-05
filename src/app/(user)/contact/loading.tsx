"use client";

import React from "react";

export default function Loading() {
    return (
        <div className="min-h-screen bg-black text-white animate-pulse">
            {/* 🔶 Hero Section Skeleton */}
            <section className="relative h-[25rem] w-full bg-stone-900 flex flex-col justify-center items-center text-center">
                <div className="absolute inset-0 bg-gray-800"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 px-4">
                    <div className="h-10 w-64 bg-gray-700 rounded-lg"></div>
                    <div className="h-4 w-[80%] sm:w-[500px] bg-gray-700 rounded-lg"></div>
                    <div className="h-4 w-[70%] sm:w-[450px] bg-gray-700 rounded-lg"></div>
                </div>
            </section>

            {/* 🔶 Contact Form + Info Skeleton */}
            <section className="bg-black p-6 sm:p-10 lg:p-20">
                <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-12">
                    {/* Left (Form) */}
                    <div className="flex-1 p-6 sm:p-10 bg-[rgba(20,20,20,1)] rounded-lg">
                        <div className="h-8 w-60 bg-gray-700 rounded mb-4"></div>
                        <div className="h-4 w-80 bg-gray-700 rounded mb-8"></div>

                        {/* Form Fields */}
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-2 mb-6">
                                <div className="h-4 w-32 bg-gray-700 rounded"></div>
                                <div className="h-10 bg-gray-800 rounded"></div>
                            </div>
                        ))}

                        {/* Checkbox */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-4 w-4 bg-gray-700 rounded"></div>
                            <div className="h-4 w-64 bg-gray-700 rounded"></div>
                        </div>

                        {/* Button */}
                        <div className="h-10 w-40 bg-gray-700 rounded"></div>
                    </div>

                    {/* Right (Contact Info) */}
                    <div className="flex-1 p-6 sm:p-10 bg-[rgba(20,20,20,1)] rounded-lg">
                        <div className="h-8 w-56 bg-gray-700 rounded mb-8"></div>
                        {/* Address, Email, Phone, Hours, Socials */}
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="space-y-3 mb-6">
                                <div className="h-5 w-40 bg-gray-700 rounded"></div>
                                <div className="h-4 w-56 bg-gray-800 rounded"></div>
                                <div className="h-4 w-32 bg-gray-800 rounded"></div>
                            </div>
                        ))}
                        {/* Social Icons */}
                        <div className="flex gap-4 mt-4">
                            {[...Array(2)].map((_, i) => (
                                <div key={i} className="h-10 w-10 bg-gray-700 rounded-full"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 🔶 Google Map Skeleton */}
            <section className="py-16 bg-black">
                <div className="max-w-[1600px] mx-auto px-4">
                    <div className="w-full h-[400px] md:h-[500px] bg-gray-800 rounded-lg"></div>
                </div>
            </section>
        </div>
    );
}
