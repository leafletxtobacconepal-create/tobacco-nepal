
import ArticleCard from "./article-card";

interface Article {
  id: string;
  image: string;
  title: string;
  description: string;
  author: string;
  date: string;
}

interface RelatedArticlesProps {
  currentArticleId: string | number;
  relatedArticles: Article[];
}

export default function RelatedArticles({ relatedArticles }: RelatedArticlesProps) {
  return (
    <section className="bg-black py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#EAB308]">
            Related Articles
          </h2>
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
  );
}