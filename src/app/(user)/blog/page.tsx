import FeaturedArticles from "../../../components/blog/featured";
import Hero from "../../../components/blog/hero";

interface BlogPost {
  _id: string;
  title: string;
  subtitle: string;
  content: string;
  coverImage: { secure_url: string };
  images: { secure_url: string }[];
  createdAt: string;
  updatedAt: string;
}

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

async function fetchArticles(page: number): Promise<{ articles: Article[]; pagination: Pagination }> {
  try {
    const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/blog`);
    url.searchParams.append("page", page.toString());
    // url.searchParams.append("limit", "6");

    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch blog posts");
    }

    const { data, pagination } = await response.json();

    const itemsPerPage = 6;
    const startIndex = (pagination.currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + data.length, pagination.totalItems);

    return {
      articles: data.map((post: BlogPost) => ({
        id: post._id,
        image: post.coverImage.secure_url || "/placeholder.svg",
        title: post.title,
        description: post.subtitle,
        author: "Mr. Shah",
        date: new Date(post.createdAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      })),
      pagination: {
        totalItems: pagination.totalItems,
        totalPages: pagination.totalPages,
        currentPage: pagination.currentPage,
        startIndex,
        endIndex,
      },
    };
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return {
      articles: [],
      pagination: {
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        startIndex: 0,
        endIndex: 0,
      },
    };
  }
}

export default async function BlogPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ page?: string }> 
}) {
  const resolvedSearchParams = await searchParams;
  const pageParam = resolvedSearchParams.page || "1";
  const currentPage = isNaN(parseInt(pageParam, 10)) ? 1 : parseInt(pageParam, 10);

  const { articles, pagination } = await fetchArticles(currentPage);

  return (
    <main className="min-h-screen bg-black">
      <Hero />
      {articles.length === 0 && pagination.totalItems === 0 ? (
        <div className="max-w-7xl mx-auto py-16 px-4 text-center text-gray-400 text-lg">
          Loading or no blog posts available...
        </div>
      ) : (
        <FeaturedArticles articles={articles} pagination={pagination} />
      )}
    </main>
  );
}