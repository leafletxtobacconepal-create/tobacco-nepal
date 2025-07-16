import ArticleCard from "./article-card"

interface RelatedArticlesProps {
  currentArticleId: string | number
}

export default function RelatedArticles({ currentArticleId }: RelatedArticlesProps) {
  const allArticles = [
    {
      id: 1,
      image: "/images/Article1.png",
      title: "The Art Of Cigar Making",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      author: "Mr. Shah",
      date: "2025/01/20",
    },
    {
      id: 2,
      image: "/images/Article2.png",
      title: "The Art Of Cigar Making",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      author: "Mr. Shah",
      date: "2025/01/20",
    },
    {
      id: 3,
      image: "/images/Article3.png",
      title: "The Art Of Cigar Making",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      author: "Mr. Shah",
      date: "2025/01/20",
    },
    {
      id: 4,
      image: "/images/Article4.png",
      title: "The Art Of Cigar Making",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      author: "Mr. Shah",
      date: "2025/01/20",
    },
    {
      id: 5,
      image: "/images/Article5.png",
      title: "The Art Of Cigar Making",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      author: "Mr. Shah",
      date: "2025/01/20",
    },
    {
      id: 6,
      image: "/images/Article6.png",
      title: "The Art Of Cigar Making",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      author: "Mr. Shah",
      date: "2025/01/20",
    },
  ]

  // Filter out the current article and take the first 3 related articles
  const relatedArticles = allArticles.filter((article) => article.id !== currentArticleId).slice(0, 3)

  return (
    <section className="bg-black py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#EAB308]">Related Articles</h2>
          <span className="text-[#EAB308] text-2xl">🔥</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedArticles.map((article) => (
            <ArticleCard
              key={article.id}
              id={article.id}
              image={article.image}
              title={article.title}
              description={article.description}
              author={article.author}
              date={article.date}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
