// components/SearchForm.tsx
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchForm({ initialSearch, initialSort }: { initialSearch: string; initialSort: string }) {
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
    <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-8">
      <div className="relative w-full lg:w-[300px] group">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search Products"
          className="w-full pl-14 pr-14 py-4 bg-white/95 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-transparent focus:border-[#EAB308] focus:outline-none focus:ring-4 focus:ring-[#EAB308]/20 transition-all placeholder-gray-500 text-base shadow-xl hover:shadow-2xl"
        />
        {searchTerm && (
          <button
            onClick={handleClearSearch}
            className="absolute inset-y-0 right-0 pr-5 flex items-center text-gray-400 hover:text-[#EAB308] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308]/20 to-[#F59E0B]/20 rounded-2xl -z-10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
      </div>

      <div className="relative w-full lg:w-[300px] group">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
          </svg>
        </div>
        <select
          value={sortOption}
          onChange={handleSortChange}
          className="w-full pl-14 pr-14 py-4 bg-white/95 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-transparent focus:border-[#EAB308] focus:outline-none focus:ring-4 focus:ring-[#EAB308]/20 transition-all appearance-none cursor-pointer text-base shadow-xl hover:shadow-2xl"
        >
          <option value="latest">Sort by Latest</option>
          <option value="oldest">Sort by Oldest</option>
        </select>
        <div className="absolute inset-y-0 right-0 pr-5 flex items-center">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308]/20 to-[#F59E0B]/20 rounded-2xl -z-10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
      </div>
    </div>
  );
}