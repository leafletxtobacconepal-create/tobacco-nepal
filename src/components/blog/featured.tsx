import ArticleCard from "./article-card";
import Link from "next/link";

interface Article {
  id: string;
  image: string;
  title: string;
  description: string;
  author: string;
  date: string;
}

interface Pagination {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}

interface FeaturedArticlesProps {
  articles: Article[];
  pagination: Pagination;
}

export default function FeaturedArticles({ articles, pagination }: FeaturedArticlesProps) {
  const { totalPages, currentPage } = pagination;

  return (
    <section className="bg-black py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#EAB308]">
            Featured Articles
          </h2>
          <span className="text-[#EAB308] text-2xl">🔥</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.length > 0 ? (
            articles.map((article) => (
              <ArticleCard
                key={article.id}
                id={article.id}
                image={article.image}
                title={article.title}
                description={article.description}
                author={article.author}
                date={article.date}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 text-lg">
              No articles found.
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-12">
            <Link
              href={`/blog?${new URLSearchParams({
                page: (currentPage - 1).toString(),
              })}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-disabled={currentPage === 1}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <Link
                  key={pageNum}
                  href={`/blog?${new URLSearchParams({
                    page: pageNum.toString(),
                  })}`}
                  className={`w-12 h-12 flex items-center justify-center rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 ${currentPage === pageNum
                    ? "bg-[#EAB308] text-black shadow-lg shadow-[#EAB308]/50"
                    : "bg-[#2D2D2D] text-white hover:bg-[#3D3D3D] shadow-md"}`}
                >
                  {pageNum}
                </Link>
              );
            })}

            <Link
              href={`/blog?${new URLSearchParams({
                page: (currentPage + 1).toString(),
              })}`}
              className={`p-4 rounded-xl bg-gradient-to-r from-[#2D2D2D] to-[#1A1A1A] text-white hover:from-[#3D3D3D] hover:to-[#2D2D2D] transition-all duration-300 shadow-lg transform hover:scale-105 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
              aria-disabled={currentPage === totalPages}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}