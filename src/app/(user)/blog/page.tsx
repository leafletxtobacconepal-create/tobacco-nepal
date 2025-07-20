import FeaturedArticles from "../../../../components/blog/featured";
import Hero from "../../../../components/blog/hero";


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
  id: string; // Changed to 'id'
  image: string;
  title: string;
  description: string;
  author: string;
  date: string;
}

async function fetchArticles(): Promise<Article[]> {
  try {
    const response = await fetch("https://tobacco-backend.onrender.com/api/blog", {
      headers: {
        Accept: "application/json",
      },
     next: { revalidate: 60 } ,
    });

    if (!response.ok) {
      throw new Error("Failed to fetch blog posts");
    }

    const { data } = await response.json();

    return data.map((post: BlogPost) => ({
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
    }));
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }
}

export default async function BlogPage() {
  const articles = await fetchArticles();

  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <FeaturedArticles articles={articles} />
    </main>
  );
}