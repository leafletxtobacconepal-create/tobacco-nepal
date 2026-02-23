"use client";

import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import { Category } from "../../../types";

type CategoryFilterProps = {
	categories: Category[];
	selectedCategory: string;
};

export default function CategoryFilter({
	categories,
	selectedCategory,
}: CategoryFilterProps) {
	const router = useRouter();
	const [isOpen, setIsOpen] = useState(false);
	const scrollContainerRef = useRef<HTMLDivElement>(null);

	const handleCategoryChange = (categoryId: string) => {
		const query = categoryId ? `?category=${categoryId}` : "";
		router.push(`/product${query}`, { scroll: false });
		setIsOpen(false);
	};

	const scroll = (direction: "left" | "right") => {
		if (scrollContainerRef.current) {
			const scrollAmount = 300;
			const newScrollLeft =
				scrollContainerRef.current.scrollLeft +
				(direction === "left" ? -scrollAmount : scrollAmount);
			scrollContainerRef.current.scrollTo({
				left: newScrollLeft,
				behavior: "smooth",
			});
		}
	};

	return (
		<div className="mb-8 w-full">
			{/* Mobile Dropdown */}
			<div className="md:hidden relative w-full">
				<button
					onClick={() => setIsOpen(!isOpen)}
					className="w-full flex items-center justify-between px-4 py-3 bg-[#2D2D2D] text-white rounded-lg border border-[#EAB308]/30 focus:outline-none focus:ring-2 focus:ring-[#EAB308] cursor-pointer"
				>
					<span>
						{selectedCategory
							? categories.find((cat) => cat._id === selectedCategory)
									?.categoryName || "Select Category"
							: "All Categories"}
					</span>
					<svg
						className={`w-5 h-5 transform transition-transform ${
							isOpen ? "rotate-180" : ""
						}`}
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M19 9l-7 7-7-7"
						/>
					</svg>
				</button>

				{isOpen && (
					<div className="absolute z-10 w-full mt-1 bg-[#2D2D2D] border border-[#EAB308]/30 rounded-lg shadow-lg">
						<div
							className={`px-4 py-3 cursor-pointer ${
								!selectedCategory
									? "bg-[#EAB308]/20 text-[#EAB308]"
									: "text-white hover:bg-[#3D3D3D]"
							}`}
							onClick={() => handleCategoryChange("")}
						>
							All Categories
						</div>
						{categories.map((category) => (
							<div
								key={category._id}
								className={`px-4 py-3 cursor-pointer ${
									selectedCategory === category._id
										? "bg-[#EAB308]/20 text-[#EAB308]"
										: "text-white hover:bg-[#3D3D3D]"
								}`}
								onClick={() => handleCategoryChange(category._id)}
							>
								{category.categoryName}
							</div>
						))}
					</div>
				)}
			</div>

			{/* Desktop Buttons with Slider */}
			<div className="hidden md:block relative max-w-[1600px] mx-auto p-2">
				{/* Left Arrow */}
				{categories.length > 0 && (
					<button
						onClick={() => scroll("left")}
						className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-700 rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
						aria-label="Scroll left"
					>
						<svg
							className="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M15 19l-7-7 7-7"
							/>
						</svg>
					</button>
				)}

				{/* Scrollable Container */}
				<div
					ref={scrollContainerRef}
					className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-12"
					style={{
						scrollbarWidth: "none",
						msOverflowStyle: "none",
					}}
				>
					<button
						onClick={() => handleCategoryChange("")}
						className={`relative flex-shrink-0 flex items-center justify-center h-20 min-w-[200px] px-4 py-2 rounded-lg text-sm lg:text-lg font-semibold transition-all duration-300 cursor-pointer ${
							selectedCategory === ""
								? "bg-[#FEF3C7] text-[#F59E0B] shadow-md"
								: "bg-white text-gray-700 hover:-translate-y-1 hover:shadow-lg hover:bg-[#FFF7E6] hover:text-[#EAB308]"
						}`}
					>
						All Categories
					</button>

					{categories.map((category) => (
						<button
							key={category._id}
							onClick={() => handleCategoryChange(category._id)}
							className={`relative flex-shrink-0 flex items-center justify-center h-20 min-w-[200px] px-4 py-2 rounded-lg text-sm lg:text-lg font-semibold transition-all duration-300 cursor-pointer ${
								selectedCategory === category._id
									? "bg-[#FEF3C7] text-[#EAB308] shadow-md"
									: "bg-white text-gray-700 hover:-translate-y-1 hover:shadow-lg hover:bg-[#FFF7E6] hover:text-[#EAB308]"
							}`}
						>
							{category.categoryName}
						</button>
					))}
				</div>

				{/* Right Arrow */}
				{categories.length > 0 && (
					<button
						onClick={() => scroll("right")}
						className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-700 rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
						aria-label="Scroll right"
					>
						<svg
							className="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M9 5l7 7-7 7"
							/>
						</svg>
					</button>
				)}
			</div>
		</div>
	);
}
