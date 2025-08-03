// // app/blog/[id]/page.tsx
// import BlogPostHero from "../../../../../components/blog/bloghero";
// import BlogContentSection from "../../../../../components/blog/blogcontent";
// import RelatedArticles from "../../../../../components/blog/relatedarticle";

// // Define Blog interface
// export interface Blog {
//   _id: string;
//   title: string;
//   subtitle: string;
//   content: string;
//   coverImage: {
//     publicId: string;
//     secure_url: string;
//   };
//   images?: Array<{
//     publicId: string;
//     secure_url: string;
//     _id: string;
//   }>;
//   createdAt: string;
//   updatedAt: string;
// }

// // Define Article interface for RelatedArticles
// interface Article {
//   id: string;
//   image: string;
//   title: string;
//   description: string;
//   author: string;
//   date: string;
//   tag?: string;
// }

// // Fetch individual blog post by ID
// async function fetchBlogPost(id: string): Promise<Blog | null> {
//   try {
//     const response = await fetch(`https://tobacco-backend.onrender.com/api/blog/${id}`, {
//       headers: {
//         Accept: "application/json",
//       },
//       cache: "no-store",
//     });

//     if (!response.ok) {
//       throw new Error(`Failed to fetch blog post: ${response.statusText}`);
//     }

//     const { data } = await response.json();
//     return data as Blog;
//   } catch (error) {
//     console.error("Error fetching blog post:", error);
//     return null;
//   }
// }

// // Fetch related articles (excluding the current article)
// async function fetchRelatedArticles(currentArticleId: string): Promise<Article[]> {
//   try {
//     const response = await fetch("https://tobacco-backend.onrender.com/api/blog", {
//       headers: {
//         Accept: "application/json",
//       },
//       cache: "no-store",
//     });

//     if (!response.ok) {
//       throw new Error("Failed to fetch related articles");
//     }

//     const { data } = await response.json();
//     return data
//       .filter((post: Blog) => post._id !== currentArticleId)
//       .slice(0, 3) // Limit to 3 related articles
//       .map((post: Blog) => ({
//         id: post._id,
//         image: post.coverImage.secure_url || "/placeholder.svg",
//         title: post.title,
//         description: post.subtitle,
//         author: "Mr. Shah", // Adjust if author is dynamic
//         date: new Date(post.createdAt).toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         }),
//         tag: "Sustainable Methods", // Adjust if tag is dynamic
//       }));
//   } catch (error) {
//     console.error("Error fetching related articles:", error);
//     return [];
//   }
// }

// export default async function IndividualBlogPage({ params }: { params: { id: string } }) {
//   const blogPost = await fetchBlogPost(params.id);
//   const relatedArticles = await fetchRelatedArticles(params.id);

//   if (!blogPost) {
//     return (
//       <main className="min-h-screen bg-black">
//         <div className="container mx-auto max-w-7xl text-center py-16">
//           <h1 className="text-4xl text-[#FF7700] font-bold">Blog Post Not Found</h1>
//           <p className="text-[#EAB308] mt-4">The requested blog post could not be found.</p>
//         </div>
//       </main>
//     );
//   }

//   // Transform API data to match the article structure for components
//   const article = {
//     id: blogPost._id,
//     heroImage: blogPost.coverImage.secure_url || "/placeholder.svg",
//     title: blogPost.title,
//     description: blogPost.subtitle,
//     author: "Mr. Shah", // Adjust if author is dynamic
//     date: new Date(blogPost.createdAt).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     }),
//     tag: "Sustainable Methods", // Adjust if tag is dynamic
//     contentSections: [
//       {
//         heading: "Main Content", // Adjust based on content structure
//         paragraphs: blogPost.content.split("\n").filter((p) => p.trim()), // Split content into paragraphs
//         image: blogPost.images && blogPost.images.length > 0 ? blogPost.images[0].secure_url : "/placeholder.svg",
//         imagePosition: "right" as "left" | "right",
//       },
//       // Add more sections if content is structured
//     ],
//   };

//   return (
//     <main className="min-h-screen bg-black">
//       <BlogPostHero
//         image={article.heroImage}
//         title={article.title}
//         description={article.description}
//         author={article.author}
//         date={article.date}
//         tag={article.tag}
//       />

//       <div className="container mx-auto max-w-7xl">
//         {article.contentSections.map((section, index) => (
//           <BlogContentSection
//             key={index}
//             heading={section.heading}
//             paragraphs={section.paragraphs}
//             image={section.image}
//             imagePosition={section.imagePosition}
//           />
//         ))}
//       </div>

//       <RelatedArticles currentArticleId={article.id} relatedArticles={relatedArticles} />
//     </main>
//   );
// }

// // import React from 'react'

// // const page = () => {
// //   return (
// //     <div>page</div>
// //   )
// // }

// // export default page


// // "use client";

// // import { useEffect, useState } from "react";
// // import dynamic from "next/dynamic";
// // import { useRouter } from "next/router";
// // import BlogPostHero from "../../components/blog/bloghero";
// // import RelatedArticles from "../../components/blog/relatedarticle";
// // import "react-quill/dist/quill.snow.css";

// // const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// // interface BlogPost {
// //   _id: string;
// //   title: string;
// //   subtitle: string;
// //   content: string; // Rich text (HTML)
// //   coverImage: { secure_url: string };
// //   images: { secure_url: string }[];
// //   createdAt: string;
// //   updatedAt: string;
// // }

// // export default function IndividualBlogPage({ params }: { params: { id: string } }) {
// //   const [blog, setBlog] = useState<BlogPost | null>(null);
// //   const [error, setError] = useState("");
// //   const router = useRouter();
// //   const { id } = params;

// //   useEffect(() => {
// //     const fetchBlog = async () => {
// //       try {
// //         const response = await fetch(`https://tobacco-backend.onrender.com/api/blog/${id}`, {
// //           headers: {
// //             Accept: "application/json",
// //           },
// //           cache: "no-store",
// //         });

// //         if (!response.ok) {
// //           throw new Error("Failed to fetch blog post");
// //         }

// //         const { data } = await response.json();
// //         setBlog(data);
// //       } catch (err) {
// //         setError(err instanceof Error ? err.message : "An error occurred");
// //       }
// //     };
// //     if (id) fetchBlog();
// //   }, [id]);

// //   if (error) return <div className="text-red-500 text-center">{error}</div>;
// //   if (!blog) return <div className="text-center">Loading...</div>;

// //   return (
// //     <main className="min-h-screen bg-black">
// //       <BlogPostHero
// //         image={blog.coverImage.secure_url}
// //         title={blog.title}
// //         description={blog.subtitle}
// //         author="Mr. Shah" // Replace with dynamic author if available
// //         date={new Date(blog.createdAt).toLocaleDateString("en-US", {
// //           year: "numeric",
// //           month: "long",
// //           day: "numeric",
// //         })}
// //         tag="Sustainable Methods" // Replace with dynamic tag if available
// //       />

// //       <div className="container mx-auto max-w-7xl p-4">
// //         <div className="bg-white p-6 rounded">
// //           <ReactQuill
// //             value={blog.content} // Render rich text content
// //             readOnly
// //             theme="snow"
// //             modules={{ toolbar: false }}
// //             className="bg-white"
// //           />
// //         </div>
// //         {blog.images.length > 0 && (
// //           <div className="mt-6">
// //             <h2 className="text-xl font-bold text-white mb-4">Additional Images</h2>
// //             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
// //               {blog.images.map((img, index) => (
// //                 <img
// //                   key={index}
// //                   src={img.secure_url}
// //                   alt={`Blog image ${index + 1}`}
// //                   className="w-full h-48 object-cover rounded"
// //                 />
// //               ))}
// //             </div>
// //           </div>
// //         )}
// //       </div>

// //       <RelatedArticles currentArticleId={blog._id} />
// //     </main>
// //   );
// // }


// // "use client";

// // import { useEffect, useState } from "react";
// // import dynamic from "next/dynamic";
// // import Image from "next/image";

// // import BlogPostHero from "../../../../../components/blog/bloghero";
// // import RelatedArticles from "../../../../../components/blog/relatedarticle";
// // import "react-quill/dist/quill.snow.css";

// // const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// // interface BlogPost {
// //   _id: string;
// //   title: string;
// //   subtitle: string;
// //   contents: string[]; // Array of rich text paragraphs
// //   coverImage: { secure_url: string };
// //   images: { secure_url: string }[];
// //   createdAt: string;
// //   updatedAt: string;
// // }

// // export default function IndividualBlogPage({ params }: { params: { id: string } }) {
// //   const [blog, setBlog] = useState<BlogPost | null>(null);
// //   const [error, setError] = useState("");

// //   const { id } = params;

// //   useEffect(() => {
// //     const fetchBlog = async () => {
// //       try {
// //         const response = await fetch(`https://tobacco-backend.onrender.com/api/blog/${id}`, {
// //           headers: {
// //             Accept: "application/json",
// //           },
// //           cache: "no-store",
// //         });

// //         if (!response.ok) {
// //           throw new Error("Failed to fetch blog post");
// //         }

// //         const { data } = await response.json();
// //         setBlog(data);
// //       } catch (err) {
// //         setError(err instanceof Error ? err.message : "An error occurred");
// //       }
// //     };
// //     if (id) fetchBlog();
// //   }, [id]);

// //   if (error) return <div className="text-red-500 text-center">{error}</div>;
// //   if (!blog) return <div className="text-center">Loading...</div>;

// //   return (
// //     <main className="min-h-screen bg-black">
// //       <BlogPostHero
// //         image={blog.coverImage.secure_url}
// //         title={blog.title}
// //         description={blog.subtitle}
// //         author="Mr. Shah" // Replace with dynamic author if available
// //         date={new Date(blog.createdAt).toLocaleDateString("en-US", {
// //           year: "numeric",
// //           month: "long",
// //           day: "numeric",
// //         })}
// //         tag="Sustainable Methods" // Replace with dynamic tag if available
// //       />

// //       <div className="container mx-auto max-w-7xl p-4">
// //         <div className="bg-white p-6 rounded">
// //           {blog.contents.map((content, index) => (
// //             <div key={index} className="mb-6">
// //               <h2 className="text-xl font-bold mb-2">Section {index + 1}</h2>
// //               <ReactQuill
// //                 value={content}
// //                 readOnly
// //                 theme="snow"
// //                 modules={{ toolbar: false }}
// //                 className="bg-white"
// //               />
// //             </div>
// //           ))}
// //         </div>
// //         {blog.images.length > 0 && (
// //           <div className="mt-6">
// //             <h2 className="text-xl font-bold text-white mb-4">Additional Images</h2>
// //             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
// //               {blog.images.map((img, index) => (
// //   <div key={index} className="relative w-full h-48 rounded overflow-hidden">
// //     <Image
// //       src={img.secure_url}
// //       alt={`Blog image ${index + 1}`}
// //       fill
// //       className="object-cover rounded"
// //     />
// //   </div>
// // ))}
// //             </div>
// //           </div>
// //         )}
// //       </div>

// //       <RelatedArticles currentArticleId={blog._id} relatedArticles={[]} />

// //     </main>
// //   );
// // }

// // "use client";

// // import { useEffect, useState } from "react";
// // import dynamic from "next/dynamic";
// // import Image from "next/image";
// // import Head from "next/head";
// // import { use } from "react";

// // import BlogPostHero from "../../../../../components/blog/bloghero";
// // import RelatedArticles from "../../../../../components/blog/relatedarticle";
// // import "react-quill/dist/quill.snow.css";

// // const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// // interface BlogPost {
// //   _id: string;
// //   title: string;
// //   subtitle: string;
// //   content: string[]; // Changed to match backend
// //   coverImage: { secure_url: string };
// //   images: { secure_url: string }[];
// //   createdAt: string;
// //   updatedAt: string;
// //   author?: string; // Optional to handle missing data
// //   tags?: string[]; // Optional to handle missing data
// // }

// // interface Article {
// //   id: string;
// //   image: string;
// //   title: string;
// //   description: string;
// //   author: string;
// //   date: string;
// // }

// // export default function IndividualBlogPage({ params }: { params: Promise<{ id: string }> }) {
// //   const [blog, setBlog] = useState<BlogPost | null>(null);
// //   const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
// //   const [error, setError] = useState<string>("");

// //   const { id } = use(params);

// //   useEffect(() => {
// //     const fetchBlog = async () => {
// //       try {
// //         const response = await fetch(`https://tobacco-backend.onrender.com/api/blog/${id}`, {
// //           headers: { Accept: "application/json" },
// //           cache: "force-cache",
// //         });

// //         if (!response.ok) {
// //           throw new Error(`Failed to fetch blog post: ${response.status} ${response.statusText}`);
// //         }

// //         const { data }: { data: BlogPost } = await response.json();
        
// //         // Sanitize malformed content (e.g., JSON strings in content array)
// //         const sanitizedContent = data.content.map((item) => {
// //           try {
// //             // Check if item is a JSON string like "[...]"
// //             if (item.startsWith("[") && item.endsWith("]")) {
// //               const parsed = JSON.parse(item);
// //               return Array.isArray(parsed) ? parsed[0] : item;
// //             }
// //             return item;
// //           } catch {
// //             return item; // Fallback to original content if parsing fails
// //           }
// //         });

// //         setBlog({ ...data, content: sanitizedContent });

// //         // Fetch related articles
// //         const relatedResponse = await fetch(
// //           `https://tobacco-backend.onrender.com/api/blog?exclude=${id}`,
// //           { cache: "force-cache" }
// //         );
// //         if (!relatedResponse.ok) {
// //           console.warn(`Failed to fetch related articles: ${relatedResponse.status}`);
// //           setRelatedArticles([]);
// //           return;
// //         }
// //         const { data: relatedData }: { data: BlogPost[] } = await relatedResponse.json();

// //         const mappedArticles: Article[] = relatedData.map((post) => ({
// //           id: post._id,
// //           image: post.coverImage.secure_url,
// //           title: post.title,
// //           description: post.subtitle,
// //           author: post.author || "Unknown Author",
// //           date: new Date(post.createdAt).toLocaleDateString("en-US", {
// //             year: "numeric",
// //             month: "long",
// //             day: "numeric",
// //           }),
// //         }));
// //         setRelatedArticles(mappedArticles);
// //       } catch (err) {
// //         setError(err instanceof Error ? err.message : "An error occurred while fetching the blog post");
// //       }
// //     };
// //     if (id) fetchBlog();
// //   }, [id]);

// //   if (error)
// //     return (
// //       <div className="min-h-screen bg-black flex items-center justify-center">
// //         <div className="text-red-500 text-center">
// //           {error}
// //           <button
// //             onClick={() => window.location.reload()}
// //             aria-label="Retry loading blog post"
// //             className="ml-4 text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
// //           >
// //             Retry
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   if (!blog) return <div className="text-center text-white bg-black min-h-screen">Loading...</div>;

// //   return (
// //     <main className="min-h-screen bg-black">
// //       <Head>
// //         <title>{blog.title}</title>
// //         <meta name="description" content={blog.subtitle} />
// //         <meta property="og:image" content={blog.coverImage.secure_url} />
// //       </Head>

// //       <BlogPostHero
// //         image={blog.coverImage.secure_url}
// //         title={blog.title}
// //         description={blog.subtitle}
// //         author={blog.author || "Mr. Shah"}
// //         date={new Date(blog.createdAt).toLocaleDateString("en-US", {
// //           year: "numeric",
// //           month: "long",
// //           day: "numeric",
// //         })}
// //         tag={blog.tags?.[0] || "General"}
// //       />

// //       <div className="container mx-auto max-w-7xl p-4">
// //         <div className="bg-white p-6 rounded">
// //           {blog.content.length === 0 ? (
// //             <p className="text-gray-500">No content available for this blog.</p>
// //           ) : (
// //             blog.content.map((content, index) => (
// //               <div key={index} className="mb-6">
// //                 <h2 className="text-xl font-bold mb-2">Section {index + 1}</h2>
// //                 <ReactQuill
// //                   value={content}
// //                   readOnly
// //                   theme="snow"
// //                   modules={{ toolbar: false }}
// //                   className="bg-white"
// //                 />
// //               </div>
// //             ))
// //           )}
// //         </div>
// //         {blog.images.length > 0 && (
// //           <div className="mt-6">
// //             <h2 className="text-xl font-bold text-white mb-4">Additional Images</h2>
// //             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
// //               {blog.images.map((img, index) => (
// //                 <div key={index} className="relative w-full h-48 rounded overflow-hidden">
// //                   <Image
// //                     src={img.secure_url}
// //                     alt={`Blog image ${index + 1}`}
// //                     fill
// //                     className="object-cover rounded"
// //                     placeholder="blur"
// //                     blurDataURL="/placeholder-image.jpg"
// //                   />
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         )}
// //       </div>

// //       <RelatedArticles currentArticleId={blog._id} relatedArticles={relatedArticles} />
// //     </main>
// //   );
// // }

// // import React from 'react'

// // const page = () => {
// //   return (
// //     <div>page</div>
// //   )
// // }

// // export default page



// // app/blog/[id]/page.tsx
// import BlogPostHero from "../../../../../components/blog/bloghero";
// import BlogContentSection from "../../../../../components/blog/blogcontent";
// import RelatedArticles from "../../../../../components/blog/relatedarticle";

// // Define Blog interface
// export interface Blog {
//   _id: string;
//   title: string;
//   subtitle: string;
//   content: string;
//   coverImage: {
//     publicId: string;
//     secure_url: string;
//   };
//   images?: Array<{
//     publicId: string;
//     secure_url: string;
//     _id: string;
//   }>;
//   createdAt: string;
//   updatedAt: string;
// }


// interface Article {
//   id: string;
//   image: string;
//   title: string;
//   description: string;
//   author: string;
//   date: string;
//   tag?: string;
// }

// // Fetch individual blog post by ID from the list endpoint
// async function fetchBlogPost(id: string): Promise<Blog | null> {
//   try {
//     const response = await fetch("https://tobacco-backend.onrender.com/api/blog", {
//       headers: {
//         Accept: "application/json",
//       },
//       cache: "no-store",
//     });

//     if (!response.ok) {
//       throw new Error(`Failed to fetch blog posts: ${response.statusText}`);
//     }

//     const { data } = await response.json();
//     const blogPost = data.find((post: Blog) => post._id === id);
//     if (!blogPost) {
//       throw new Error("Blog post not found in the list");
//     }
//     return blogPost as Blog;
//   } catch (error) {
//     console.error("Error fetching blog post:", error);
//     return null;
//   }
// }

// // Fetch related articles (excluding the current article)
// async function fetchRelatedArticles(currentArticleId: string): Promise<Article[]> {
//   try {
//     const response = await fetch("https://tobacco-backend.onrender.com/api/blog", {
//       headers: {
//         Accept: "application/json",
//       },
//       cache: "no-store",
//     });

//     if (!response.ok) {
//       throw new Error("Failed to fetch related articles");
//     }

//     const { data } = await response.json();
//     return data
//       .filter((post: Blog) => post._id !== currentArticleId)
//       .slice(0, 3) // Limit to 3 related articles
//       .map((post: Blog) => ({
//         id: post._id,
//         image: post.coverImage.secure_url || "/placeholder.svg",
//         title: post.title,
//         description: post.subtitle,
//         author: "Mr. Shah", // Adjust if author is dynamic
//         date: new Date(post.createdAt).toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         }),
//         tag: "Sustainable Methods", // Adjust if tag is dynamic
//       }));
//   } catch (error) {
//     console.error("Error fetching related articles:", error);
//     return [];
//   }
// }

// export default async function IndividualBlogPage({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params; // Await the params object to access id
//   const blogPost = await fetchBlogPost(id);
//   const relatedArticles = await fetchRelatedArticles(id);

//   if (!blogPost) {
//     return (
//       <main className="min-h-screen bg-black">
//         <div className="container mx-auto max-w-7xl text-center py-16">
//           <h1 className="text-4xl text-[#FF7700] font-bold">Blog Post Not Found</h1>
//           <p className="text-[#EAB308] mt-4">The requested blog post could not be found.</p>
//         </div>
//       </main>
//     );
//   }

//   // Transform API data to match the article structure for components
//   const article = {
//     id: blogPost._id,
//     heroImage: blogPost.coverImage.secure_url || "/placeholder.svg",
//     title: blogPost.title,
//     description: blogPost.subtitle,
//     author: "Mr. Shah", // Adjust if author is dynamic
//     date: new Date(blogPost.createdAt).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     }),
//     tag: "Sustainable Methods", // Adjust if tag is dynamic
//     contentSections: [
//       {
//         heading: "Main Content",
//         content: blogPost.content, // Keep as HTML
//         image: blogPost.images && blogPost.images.length > 0 ? blogPost.images[0].secure_url : "/placeholder.svg",
//         imagePosition: "right" as "left" | "right",
//       },
//     ],
//   };

//   return (
//     <main className="min-h-screen bg-black">
//       <BlogPostHero
//         image={article.heroImage}
//         title={article.title}
//         description={article.description}
//         author={article.author}
//         date={article.date}
//         tag={article.tag}
//       />

//       <div className="container mx-auto max-w-7xl">
//         {article.contentSections.map((section, index) => (
//           <BlogContentSection
//             key={index}
//             heading={section.heading}
//             content={section.content}
//             image={section.image}
//             imagePosition={section.imagePosition}
//           />
//         ))}
//       </div>

//       <RelatedArticles currentArticleId={article.id} relatedArticles={relatedArticles} />
//     </main>
//   );
// }



import BlogPostHero from "../../../../components/blog/bloghero";
import BlogContentSection from "../../../../components/blog/blogcontent";
import RelatedArticles from "../../../../components/blog/relatedarticle";

export interface Blog {
  _id: string;
  title: string;
  subtitle: string;
  content: string;
  coverImage: {
    publicId: string;
    secure_url: string;
  };
  images?: Array<{
    publicId: string;
    secure_url: string;
    _id: string;
  }>;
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
  tag?: string;
}


async function fetchBlogPost(id: string): Promise<Blog | null> {
  try {
    
    const directResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blog/${id}`, {
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (directResponse.ok) {
      const { data } = await directResponse.json();
      return data as Blog;
    }


    console.warn("Direct fetch failed, falling back to fetch all posts");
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
        cache: "no-store",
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
  
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}api/blog?limit=10`, {
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch related articles");
    }

    const { data } = await response.json();
    return data
      .filter((post: Blog) => post._id !== currentArticleId)
      .slice(0, 3) 
      .map((post: Blog) => ({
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
        tag: "Sustainable Methods", 
      }));
  } catch (error) {
    console.error("Error fetching related articles:", error);
    return [];
  }
}

export default async function IndividualBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; 
  const blogPost = await fetchBlogPost(id);
  const relatedArticles = await fetchRelatedArticles(id);

  if (!blogPost) {
    return (
      <main className="min-h-screen bg-black">
        <div className="container mx-auto max-w-7xl text-center py-16">
          <h1 className="text-4xl text-[#FF7700] font-bold">Blog Post Not Found</h1>
          <p className="text-[#EAB308] mt-4">The requested blog post could not be found.</p>
          <div className="mt-8">
         



          </div>
        </div>
      </main>
    );
  }

  const article = {
    id: blogPost._id,
    heroImage: blogPost.coverImage.secure_url || "/placeholder.svg",
    title: blogPost.title,
    description: blogPost.subtitle,
    author: "Mr. Shah",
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

      <div className="container mx-auto max-w-7xl">
        {article.contentSections.map((section, index) => (
          <BlogContentSection
            key={`section-${index}`} 
            heading={section.heading}
            content={section.content}
            images={section.images}
            imagePosition={section.imagePosition}
          />
        ))}
      </div>

      <RelatedArticles currentArticleId={article.id} relatedArticles={relatedArticles} />
    </main>
  );
}