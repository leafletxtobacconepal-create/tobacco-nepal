"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchForm({
  initialSearch,
  initialSort,
}: {
  initialSearch: string;
  initialSort: string;
}) {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [sortOption, setSortOption] = useState(initialSort);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(
      `/product?${new URLSearchParams({
        ...(searchTerm && { search: searchTerm }),
        ...(sortOption !== "latest" && { sort: sortOption }),
      })}`
    );
  };

//   const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     setSortOption(e.target.value);
//     router.push(
//       `/product?${new URLSearchParams({
//         ...(searchTerm && { search: searchTerm }),
//         ...(e.target.value !== "latest" && { sort: e.target.value }),
//       })}`
//     );
//   };

  const handleClearSearch = () => {
    setSearchTerm("");
    setSortOption("latest");
    router.push("/product");
  };

  return (
		<div className="w-full mb-6">
			<form
				onSubmit={handleSearch}
				className="flex flex-col md:flex-row gap-3 justify-between md:gap-4"
			>
				{/* Search Input + Button */}
				<div className="relative flex-1 flex items-center bg-[#2D2D2D] border border-[#EAB308]/40 rounded-xl shadow-sm focus-within:shadow-md transition-all">
					{/* Search Icon */}
					<div className="absolute left-3 flex items-center pointer-events-none">
						<svg
							className="w-5 h-5 text-[#EAB308]/70"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
							/>
						</svg>
					</div>

					<input
						type="text"
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						placeholder="Search products..."
						className="w-full pl-10 pr-24 py-3 bg-transparent text-white rounded-xl focus:outline-none placeholder-gray-400 text-sm"
					/>

					{searchTerm && (
						<button
							type="button"
							onClick={handleClearSearch}
							className="absolute right-20 flex items-center text-gray-400 hover:text-[#EAB308] transition-colors duration-200"
							aria-label="Clear search"
						>
							<svg
								className="w-4 h-4"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					)}

					{/* Search Button */}
					<button
						type="submit"
						className="absolute right-2 px-5 py-2 bg-[#EAB308] text-black font-semibold rounded-lg hover:bg-[#FACC15] hover:-translate-y-0.5 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
					>
						Search
					</button>
				</div>

				{/* Sort Section */}
				<div className="w-full md:w-auto flex items-center justify-between md:justify-end bg-gradient-to-r from-[#1C1C1C] to-[#2A2A2A] border border-[#EAB308]/40 rounded-xl px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_6px_16px_rgba(234,179,8,0.25)] transition-all duration-300 group cursor-pointer backdrop-blur-md">
					{/* Filter Icon */}
					<svg
						className="w-5 h-5 text-[#EAB308]/80 mr-2 group-hover:text-[#FACC15] transition-colors duration-300"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M3 4h18M6 8h12M9 12h6M11 16h2"
						/>
					</svg>

					{/* Sort Dropdown */}
					<div className="relative w-full md:w-auto group">
						<details className="relative w-full md:w-auto group">
							<summary
								className="list-none flex items-center justify-between w-full md:w-auto cursor-pointer select-none
                bg-[#2D2D2D] border border-transparent text-sm font-medium text-[#EDEDED] rounded-xl py-2.5 px-3 pr-8
                focus:outline-none focus:ring-2 focus:ring-[#EAB308]/30 transition-all duration-200 hover:text-[#FACC15] shadow-sm hover:shadow-md"
							>
								<span>{sortOption === "latest" ? "Latest" : "Oldest"}</span>
							</summary>

							<ul className="absolute md:-right-4 mt-2 w-full md:min-w-[150px] bg-[#2D2D2D] border border-[#EAB308]/50 rounded-xl p-2 z-50 shadow-lg flex flex-col gap-1">
								<li
									className={`px-3 py-2 text-sm rounded-md cursor-pointer transition-all duration-200 ${
										sortOption === "latest"
											? "bg-[#eab308] text-[#211f1b]"
											: "text-[#EDEDED] hover:text-[#211f1b] hover:bg-[#eab308]"
									}`}
									onClick={(e) => {
										e.preventDefault();
										setSortOption("latest");
										router.push(
											`/product?${new URLSearchParams({
												...(searchTerm && { search: searchTerm }),
												// omit sort for "latest"
											})}`
										);
										(
											e.currentTarget.closest("details") as HTMLDetailsElement
										).open = false;
									}}
								>
									Latest
								</li>

								<li
									className={`px-3 py-2 text-sm cursor-pointer transition-all duration-200 rounded-md ${
										sortOption === "oldest"
											? "bg-[#eab308] text-[#211f1b]"
											: "text-[#EDEDED] hover:text-[#211f1b] hover:bg-[#eab308]"
									}`}
									onClick={(e) => {
										e.preventDefault();
										setSortOption("oldest");
										router.push(
											`/product?${new URLSearchParams({
												...(searchTerm && { search: searchTerm }),
												...(true && { sort: "oldest" }),
											})}`
										);
										(
											e.currentTarget.closest("details") as HTMLDetailsElement
										).open = false;
									}}
								>
									Oldest
								</li>
							</ul>
						</details>

						{/* Chevron Icon */}
						<div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
							<svg
								className="w-4 h-4 text-[#EAB308]/70 group-hover:text-[#FACC15] transition-colors duration-200"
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
						</div>
					</div>
				</div>
			</form>
		</div>
	);
}  