import BlogPostHero from "../../../../components/blog/bloghero";
import BlogContentSection from "../../../../components/blog/blogcontent";
import RelatedArticles from "../../../../components/blog/relatedarticle";
import { Article, Blog } from "../../../../../types";
import { extractIdFromSlug } from "@/lib/slugify";
import Link from "next/link";

async function fetchBlogPost(id: string): Promise<Blog | null> {
  try {
    const directResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blog/${id}`, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 3600 },
    });

    if (directResponse.ok) {
      const { data } = await directResponse.json();
      return data as Blog;
    }

    return await fetchBlogPostFromAll(id);
  } catch (error) {
    console.error("Error fetching blog post directly:", error);
    return await fetchBlogPostFromAll(id);
  }
}

async function fetchBlogPostFromAll(id: string): Promise<Blog | null> {
  try {
    let currentPage = 1;
    let totalPages = 1;

    do {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blog?page=${currentPage}&limit=50`, {
        headers: {
          Accept: "application/json",
        },
        next: { revalidate: 300 },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch blog posts: ${response.statusText}`);
      }

      const { data, pagination } = await response.json();

      if (pagination && pagination.totalPages) {
        totalPages = pagination.totalPages;
      }

      const blogPost = data.find((post: Blog) => post._id === id);
      if (blogPost) {
        return blogPost as Blog;
      }

      currentPage++;
    } while (currentPage <= totalPages);

    throw new Error("Blog post not found");
  } catch (error) {
    console.error("Error fetching blog post from all:", error);
    return null;
  }
}

async function fetchRelatedArticles(currentArticleId: string): Promise<Article[]> {
  try {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/blog?limit=10`;
    console.log("Fetching related articles from:", apiUrl);

    const response = await fetch(apiUrl, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch related articles: ${response.statusText}`);
    }

    const responseData = await response.json();
    const data = responseData.data;

    const related = data
      .filter((post: Blog) => post._id !== currentArticleId)
      .slice(0, 3)
      .map((post: Blog) => ({
        id: post._id,
        image: post.coverImage?.secure_url || "/placeholder.svg",
        title: post.title,
        description: post.subtitle,
        author: "Mr. Shah",
        date: new Date(post.createdAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        tag: "Sustainable Methods",
      }));

    return related;
  } catch (error) {
    console.error("Error fetching related articles:", error);
    return [];
  }
}

export default async function IndividualBlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const id = extractIdFromSlug(slug);
  const [blogPost, relatedArticles] = await Promise.all([
    fetchBlogPost(id),
    fetchRelatedArticles(id),
  ]);

  if (!blogPost) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center px-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-[#EAB308]" />
            <span className="text-[#EAB308] text-[11px] font-black tracking-[0.35em] uppercase">404</span>
            <div className="w-8 h-[2px] bg-[#EAB308]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4">Post Not Found</h1>
          <p className="text-white/40 text-lg mb-10">The requested blog post could not be found.</p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border border-[#EAB308]/40 text-[#EAB308] hover:bg-[#EAB308] hover:text-black px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300"
          >
            ← Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  const article = {
    id: blogPost._id,
    heroImage: blogPost.coverImage.secure_url || "/placeholder.svg",
    title: blogPost.title,
    description: blogPost.subtitle ?? "",
    author: "Admin",
    date: new Date(blogPost.createdAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    tag: "Sustainable Methods",
    contentSections: [
      {
        heading: "Main Content",
        content: blogPost.content,
        images: blogPost.images?.map((img, index) => ({
          secure_url: img.secure_url || "/placeholder.svg",
          publicId: img.publicId,
          _id: img._id || `image-${index}`,
        })) || [],
        imagePosition: "right" as "left" | "right",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-black">
      <BlogPostHero
        image={article.heroImage}
        title={article.title}
        description={article.description}
        author={article.author}
        date={article.date}
        tag={article.tag}
      />

      <div className="bg-black px-6 md:px-16">
        <div className="max-w-[1600px] mx-auto">
          {article.contentSections.map((section, index) => (
            <BlogContentSection
              key={`section-${index}`}
              content={section.content}
              images={section.images}
            />
          ))}
        </div>
      </div>
        {
          relatedArticles.length>0 && (
                  <RelatedArticles currentArticleId={article.id} relatedArticles={relatedArticles} />
          )
        }
    </main>
  );
}
