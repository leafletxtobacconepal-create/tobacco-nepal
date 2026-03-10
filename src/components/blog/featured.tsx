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
  const { totalPages, currentPage, totalItems } = pagination;

  return (
    <section className="bg-black py-20 px-6 md:px-16 pb-36">
      <div className="max-w-[1600px] mx-auto">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-[2px] bg-[#EAB308]" />
              <span className="text-[#EAB308] text-[11px] font-black tracking-[0.3em] uppercase">
                All Articles
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Featured{" "}
              <span className="text-[#EAB308]">Stories</span>
            </h2>
          </div>
          {totalItems > 0 && (
            <div className="hidden md:flex items-baseline gap-2">
              <span className="text-[#EAB308] font-black text-3xl leading-none">{totalItems}</span>
              <span className="text-white/30 text-sm">Articles</span>
            </div>
          )}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                tags={[]}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-white/30 text-lg py-24">
              No articles found.
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-16">
            {/* Prev */}
            <Link
              href={`/blog?${new URLSearchParams({ page: (currentPage - 1).toString() })}`}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/8 text-white/50 hover:border-[#EAB308]/40 hover:text-[#EAB308] transition-all duration-300 text-sm font-semibold ${
                currentPage === 1 ? "opacity-25 pointer-events-none" : ""
              }`}
              aria-disabled={currentPage === 1}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Prev
            </Link>

            {/* Page numbers */}
            <div className="flex items-center gap-1 mx-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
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
                    href={`/blog?${new URLSearchParams({ page: pageNum.toString() })}`}
                    className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold text-sm transition-all duration-300 ${
                      currentPage === pageNum
                        ? "bg-[#EAB308] text-black shadow-lg shadow-[#EAB308]/25"
                        : "text-white/35 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {pageNum}
                  </Link>
                );
              })}
            </div>

            {/* Next */}
            <Link
              href={`/blog?${new URLSearchParams({ page: (currentPage + 1).toString() })}`}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/8 text-white/50 hover:border-[#EAB308]/40 hover:text-[#EAB308] transition-all duration-300 text-sm font-semibold ${
                currentPage === totalPages ? "opacity-25 pointer-events-none" : ""
              }`}
              aria-disabled={currentPage === totalPages}
            >
              Next
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}

