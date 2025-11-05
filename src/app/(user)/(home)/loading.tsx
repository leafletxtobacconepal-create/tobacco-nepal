"use client";

import React from "react";

export default function Loading() {
    return (
        <div className="min-h-screen bg-black text-white animate-pulse">
            {/* Hero Section Skeleton */}
            <section className="relative h-[100vh] flex flex-col justify-center items-center text-center bg-stone-950">
                <div className="w-2/3 max-w-[700px] mx-auto">
                    <div className="h-10 bg-gray-700 rounded w-3/4 mx-auto mb-6"></div>
                    <div className="h-6 bg-gray-700 rounded w-5/6 mx-auto mb-10"></div>
                    <div className="flex justify-center space-x-6">
                        <div className="h-10 w-36 bg-gray-700 rounded-lg"></div>
                        <div className="h-10 w-36 bg-gray-700 rounded-lg"></div>
                    </div>
                </div>
            </section>

            {/* Featured Products Skeleton */}
            <section className="w-full bg-black py-16 text-center">
                <div className="max-w-[1600px] mx-auto px-4 md:px-12">
                    <div className="h-10 w-80 bg-gray-700 rounded mx-auto mb-4"></div>
                    <div className="h-6 w-96 bg-gray-700 rounded mx-auto mb-8"></div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="h-64 w-full bg-gray-800 rounded-lg mb-4"></div>
                                <div className="h-5 w-40 bg-gray-700 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Reach Skeleton */}
            <section className="w-full bg-black py-16 text-center">
                <div className="max-w-[1600px] mx-auto px-4 md:px-12">
                    <div className="h-10 w-72 bg-gray-700 rounded mx-auto mb-4"></div>
                    <div className="h-6 w-[500px] bg-gray-700 rounded mx-auto mb-10"></div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="p-6 bg-gray-800 rounded-lg">
                                <div className="h-8 w-24 bg-gray-700 rounded mb-4 mx-auto"></div>
                                <div className="h-5 w-40 bg-gray-700 rounded mx-auto"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Skeleton */}
            <section className="w-full bg-black py-16 px-6">
                <div className="max-w-[1600px] mx-auto px-4 text-center">
                    <div className="h-10 w-64 bg-gray-700 rounded mx-auto mb-6"></div>
                    <div className="h-6 w-[500px] bg-gray-700 rounded mx-auto mb-10"></div>

                    {/* Photo Gallery */}
                    <div className="flex justify-between items-center my-4">
                        <div className="h-6 w-40 bg-gray-700 rounded"></div>
                        <div className="h-6 w-20 bg-gray-700 rounded"></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-64 bg-gray-800 rounded-lg"></div>
                        ))}
                    </div>

                    {/* Video Gallery */}
                    <div className="flex justify-between items-center my-4 mt-12">
                        <div className="h-6 w-40 bg-gray-700 rounded"></div>
                        <div className="h-6 w-20 bg-gray-700 rounded"></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-64 bg-gray-800 rounded-lg"></div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Get In Touch Skeleton */}
            <section className="w-full bg-stone-950 py-20 text-center">
                <div className="max-w-[1000px] mx-auto">
                    <div className="h-10 w-80 bg-gray-700 rounded mx-auto mb-6"></div>
                    <div className="h-6 w-96 bg-gray-700 rounded mx-auto mb-10"></div>
                    <div className="flex justify-center space-x-4">
                        <div className="h-10 w-36 bg-gray-700 rounded-lg"></div>
                        <div className="h-10 w-36 bg-gray-700 rounded-lg"></div>
                    </div>
                </div>
            </section>
        </div>
    );
}
