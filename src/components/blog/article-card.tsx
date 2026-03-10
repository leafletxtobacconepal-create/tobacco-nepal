"use client";

import Image from "next/image";
import Link from "next/link";
import { createBlogSlug } from "@/lib/slugify";

interface ArticleCardProps {
	image: string;
	title: string;
	description: string;
	author: string;
	date: string;
	id: string | number;
	tags?: string[];
}

export default function ArticleCard({
	image,
	title,
	description,
	author,
	date,
	id,
	tags = [],
}: ArticleCardProps) {
	return (
		<Link href={`/blog/${createBlogSlug(title, String(id))}`} className="group block h-full">
			<article className="relative bg-[#0C0C0C] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#EAB308]/25 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#EAB308]/8 h-full flex flex-col">

				{/* Image */}
				<div className="relative h-52 w-full overflow-hidden flex-shrink-0">
					<Image
						src={image || "/placeholder.svg"}
						alt={title}
						fill
						className="object-cover transition-transform duration-700 group-hover:scale-105"
					/>
					{/* Gradient fade at bottom of image */}
					<div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-transparent to-transparent" />

					{/* Tags */}
					{tags.length > 0 && (
						<div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
							{tags.map((tag, idx) => (
								<span
									key={idx}
									className="bg-[#EAB308] text-black px-2.5 py-0.5 text-[10px] font-black tracking-wider uppercase rounded-full"
								>
									{tag}
								</span>
							))}
						</div>
					)}
				</div>

				{/* Content */}
				<div className="p-6 flex flex-col flex-1">
					{/* Author & Date row */}
					<div className="flex items-center justify-between mb-4">
						<div className="flex items-center gap-2">
							<div className="w-6 h-6 rounded-full bg-[#EAB308]/15 flex items-center justify-center flex-shrink-0">
								<svg width="11" height="11" viewBox="0 0 24 24" fill="#EAB308">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
								</svg>
							</div>
							<span className="text-[#EAB308] text-xs font-semibold">{author}</span>
						</div>
						<span className="text-white/25 text-xs">{date}</span>
					</div>

					{/* Thin gold divider */}
					<div className="w-8 h-[1.5px] bg-[#EAB308]/40 mb-4 transition-all duration-300 group-hover:w-14 group-hover:bg-[#EAB308]" />

					{/* Title */}
					<h3 className="text-white text-lg font-bold leading-snug mb-3 group-hover:text-[#EAB308] transition-colors duration-300 line-clamp-2">
						{title}
					</h3>

					{/* Description */}
					<p className="text-white/35 text-sm leading-relaxed flex-1 line-clamp-3 mb-5">
						{description}
					</p>

					{/* Read more CTA */}
					<div className="flex items-center gap-2 text-[#EAB308] text-sm font-bold mt-auto">
						<span>Read Article</span>
						<svg
							className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
						</svg>
					</div>
				</div>

				{/* Bottom glow bar on hover */}
				<div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#EAB308] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
			</article>
		</Link>
	);
}
