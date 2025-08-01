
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
  const { totalPages, currentPage, } = pagination;

  // Generate page numbers for pagination
  const maxPageButtons = 5; // Maximum number of page buttons to show
  const pageRange = Math.floor(maxPageButtons / 2);
  const startPage = Math.max(1, currentPage - pageRange);
  const endPage = Math.min(totalPages, startPage + maxPageButtons - 1);
  const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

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
        {totalPages > 0 && (
          <div className="flex flex-col sm:flex-row justify-center items-center mt-12 space-y-4 sm:space-y-0 sm:space-x-4 text-white">
          
            <div className="flex items-center gap-2">
              <button
                className="bg-gray-800 text-white px-4 py-2 rounded-lg disabled:opacity-50 hover:bg-gray-700 transition-all duration-200"
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                <Link href={`?page=${currentPage - 1}`}>← </Link>
              </button>
              {pageNumbers.map((page) => (
                <button
                  key={page}
                  className={`px-4 py-2 rounded-lg ${
                    currentPage === page
                      ? "bg-[#EAB308] text-black"
                      : "bg-gray-800 text-white hover:bg-gray-700"
                  } transition-all duration-200`}
                  aria-label={`Page ${page}`}
                >
                  <Link href={`?page=${page}`}>{page}</Link>
                </button>
              ))}
              <button
                className="bg-gray-800 text-white px-4 py-2 rounded-lg disabled:opacity-50 hover:bg-gray-700 transition-all duration-200"
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                <Link href={`?page=${currentPage + 1}`}> →</Link>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
