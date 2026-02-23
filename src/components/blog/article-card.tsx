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
		<Link href={`/blog/${createBlogSlug(title, String(id))}`}>
			<div className="bg-black rounded-xl overflow-hidden shadow-lg hover:shadow-[0_8px_25px_-2px_rgba(255,255,255,0.3)] transition-shadow duration-300 flex flex-col cursor-pointer">
				{/* Image */}
				<div className="relative h-56 w-full flex-shrink-0">
					<Image
						src={image || "/placeholder.svg"}
						alt={title}
						fill
						className="object-cover"
					/>
				</div>


				{/* Content */}
				<div className="p-6 flex flex-col flex-1">
					{/* Tags */}
					{tags.length > 0 && (
						<div className="flex flex-wrap gap-2 mb-2">
							{tags.map((tag, idx) => (
								<span
									key={idx}
									className="bg-[#51400A] text-[#FFC100] px-3 py-1 text-xs font-medium rounded-full"
								>
									{tag}
								</span>
							))}
						</div>
					)}

					{/* Author & Date */}
					<div className="flex items-center gap-2 text-sm text-[#DFAB0B] mb-3">
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="#DFAB0B"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
						</svg>
						<span>{author}</span>
						<span className="ml-auto text-[#91700B]">{date}</span>
					</div>

					{/* Title */}
					<h3 className="text-white text-xl md:text-2xl font-bold mb-2">
						{title}
					</h3>

					{/* Description */}
					<p className="text-[#C28957] text-sm leading-relaxed mb-4 flex-1">
						{description}
					</p>

					{/* Learn More Button */}
					<div className="mt-auto">
						<div className="border-2 border-[#EAB308] text-[#EAB308] font-semibold text-sm md:text-base px-5 py-1.5 rounded-lg hover:bg-[#EAB308] hover:text-black transition-all duration-200 ease-out w-full text-center cursor-pointer">
							Learn More
						</div>
					</div>
				</div>
			</div>
		</Link>
	);
}
