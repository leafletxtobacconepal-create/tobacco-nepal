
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
		<section className="bg-black border-t border-white/5 py-20 px-6 md:px-16 pb-32">
			<div className="max-w-[1600px] mx-auto">
				{/* Section header */}
				<div className="flex items-end justify-between mb-14">
					<div>
						<div className="flex items-center gap-3 mb-3">
							<div className="w-8 h-[2px] bg-[#EAB308]" />
							<span className="text-[#EAB308] text-[11px] font-black tracking-[0.3em] uppercase">Continue Reading</span>
						</div>
						<h2 className="text-4xl md:text-5xl font-black text-white">
							Related{" "}
							<span className="text-[#EAB308]">Articles</span>
						</h2>
					</div>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{relatedArticles.map((article) => (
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
					))}
				</div>
			</div>
		</section>
	);
}