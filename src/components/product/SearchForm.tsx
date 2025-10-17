// components/SearchForm.tsx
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

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    router.push(
      `/product?${new URLSearchParams({
        ...(e.target.value && { search: e.target.value }),
        ...(sortOption !== "latest" && { sort: sortOption }),
      })}`
    );
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(e.target.value);
    router.push(
      `/product?${new URLSearchParams({
        ...(searchTerm && { search: searchTerm }),
        ...(e.target.value !== "latest" && { sort: e.target.value }),
      })}`
    );
  };

  const handleClearSearch = () => {
    setSearchTerm("");
    setSortOption("latest");
    router.push("/product");
  };

  return (
    <div className="w-full mb-6">
      <div className="flex flex-col md:flex-row gap-3 justify-between md:gap-4">
        {/* Search Input */}
        <div className="relative w-l flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-500"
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
            onChange={handleSearchChange}
            placeholder="Search products..."
            className="w-full pl-10 pr-10 py-3 bg-white text-gray-800 rounded-xl border border-gray-300 
                     focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 
                     placeholder-gray-500 text-sm shadow-sm hover:shadow-md focus:shadow-md"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-blue-600 transition-colors duration-200"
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
        </div>

        {/* Sort Section with Filter Icon */}
        <div className="w-full md:w-auto">
          <div className="flex items-center justify-between md:justify-end bg-white rounded-xl p-2 border border-gray-300 shadow-sm hover:shadow-md transition-shadow duration-200">
            {/* Filter Icon on left */}
            <svg
              className="w-5 h-5 text-gray-600 flex-shrink-0 mr-2 md:mr-3"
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

            <div className="relative flex-1 md:flex-none">
              <select
                value={sortOption}
                onChange={handleSortChange}
                className="w-full md:w-auto bg-transparent border-none py-1 pl-2 pr-6 text-sm text-gray-800 rounded-lg 
                         focus:ring-2 focus:ring-blue-100 focus:outline-none cursor-pointer appearance-none"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
              </select>

              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-500"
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
        </div>
      </div>
    </div>
  );
}
