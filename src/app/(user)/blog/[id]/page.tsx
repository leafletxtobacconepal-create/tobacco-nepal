// import BlogPostHero from "../../../../components/blog/bloghero"
// import BlogContentSection from "../../../../components/blog/blogcontent"
// import RelatedArticles from "../../../../components/blog/relatedarticle"

// export default function IndividualBlogPage({ params }: { params: { id: string } }) {

//   const article = {
//     id: params.id,
//     heroImage: "/images/blogHome.png", 
//     title: "The Art Of Cigar Making",
//     description:
//       "Experience the journey from farm to finished product through captivating visuals of our photography, practices, and production.",
//     author: "Mr. Shah",
//     date: "2025/01/20",
//     tag: "Sustainable Methods",
//     contentSections: [
//       {
//         heading: "Traditional Caring Methods",
//         paragraphs: [
//           "Tobacco curing is one of the most critical processes in tobacco production, determining the final quality, flavor, and characteristics of the leaf. This ancient art has evolved significantly over the centuries, with traditional methods now being enhanced by modern technology.",
//           "For generations, tobacco farmers have relied on time-tested methods passed down through families. Air curing, the most traditional method, involves hanging tobacco leaves in well-ventilated barns where natural air circulation slowly removes moisture over 4-8 weeks.",
//           "The curing, another traditional approach, uses controlled smoke and heat from smoldering hardwood fires. This method imports distinctive smoky flavors and is particularly popular for certain tobacco varieties used in specialty products.",
//         ],
//         image: "/images/blog1.png", 
//         imagePosition: "right",
//       },
//       {
//         heading: "Modern Innovations",
//         paragraphs: [
//           "Today's tobacco industry has embraced technology to improve consistency and efficiency. Climate-controlled curing facilities now allow precise management of temperature, humidity, and airflow. These systems can replicate ideal natural conditions regardless of external weather, ensuring consistent quality year-round.",
//           "Advanced monitoring systems track moisture levels, temperature variations, and air circulation patterns in real-time. This data-driven approach helps optimize the curing process and reduce losses due to over-drying or mold development. These systems can replicate ideal natural conditions regardless of external weather, ensuring consistent quality year-round.",
//         ],
//         image: "/images/blog2.png", 
//         imagePosition: "right", 
//       },
//     ],
//   }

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

//       <div className="container mx-auto  max-w-7xl">
//         {article.contentSections.map((section, index) => (
//           <BlogContentSection
//             key={index}
//             heading={section.heading}
//             paragraphs={section.paragraphs}
//             image={section.image}
//             imagePosition={section.imagePosition as "left" | "right"}
//           />
//         ))}
//       </div>

//       <RelatedArticles currentArticleId={article.id} />
//     </main>
//   )
// }

// import React from 'react'

// const page = () => {
//   return (
//     <div>page</div>
//   )
// }

// export default page


// "use client";

// import { useEffect, useState } from "react";
// import dynamic from "next/dynamic";
// import { useRouter } from "next/router";
// import BlogPostHero from "../../components/blog/bloghero";
// import RelatedArticles from "../../components/blog/relatedarticle";
// import "react-quill/dist/quill.snow.css";

// const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// interface BlogPost {
//   _id: string;
//   title: string;
//   subtitle: string;
//   content: string; // Rich text (HTML)
//   coverImage: { secure_url: string };
//   images: { secure_url: string }[];
//   createdAt: string;
//   updatedAt: string;
// }

// export default function IndividualBlogPage({ params }: { params: { id: string } }) {
//   const [blog, setBlog] = useState<BlogPost | null>(null);
//   const [error, setError] = useState("");
//   const router = useRouter();
//   const { id } = params;

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         const response = await fetch(`https://tobacco-backend.onrender.com/api/blog/${id}`, {
//           headers: {
//             Accept: "application/json",
//           },
//           cache: "no-store",
//         });

//         if (!response.ok) {
//           throw new Error("Failed to fetch blog post");
//         }

//         const { data } = await response.json();
//         setBlog(data);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "An error occurred");
//       }
//     };
//     if (id) fetchBlog();
//   }, [id]);

//   if (error) return <div className="text-red-500 text-center">{error}</div>;
//   if (!blog) return <div className="text-center">Loading...</div>;

//   return (
//     <main className="min-h-screen bg-black">
//       <BlogPostHero
//         image={blog.coverImage.secure_url}
//         title={blog.title}
//         description={blog.subtitle}
//         author="Mr. Shah" // Replace with dynamic author if available
//         date={new Date(blog.createdAt).toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         })}
//         tag="Sustainable Methods" // Replace with dynamic tag if available
//       />

//       <div className="container mx-auto max-w-7xl p-4">
//         <div className="bg-white p-6 rounded">
//           <ReactQuill
//             value={blog.content} // Render rich text content
//             readOnly
//             theme="snow"
//             modules={{ toolbar: false }}
//             className="bg-white"
//           />
//         </div>
//         {blog.images.length > 0 && (
//           <div className="mt-6">
//             <h2 className="text-xl font-bold text-white mb-4">Additional Images</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {blog.images.map((img, index) => (
//                 <img
//                   key={index}
//                   src={img.secure_url}
//                   alt={`Blog image ${index + 1}`}
//                   className="w-full h-48 object-cover rounded"
//                 />
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <RelatedArticles currentArticleId={blog._id} />
//     </main>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import dynamic from "next/dynamic";
// import Image from "next/image";

// import BlogPostHero from "../../../../../components/blog/bloghero";
// import RelatedArticles from "../../../../../components/blog/relatedarticle";
// import "react-quill/dist/quill.snow.css";

// const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// interface BlogPost {
//   _id: string;
//   title: string;
//   subtitle: string;
//   contents: string[]; // Array of rich text paragraphs
//   coverImage: { secure_url: string };
//   images: { secure_url: string }[];
//   createdAt: string;
//   updatedAt: string;
// }

// export default function IndividualBlogPage({ params }: { params: { id: string } }) {
//   const [blog, setBlog] = useState<BlogPost | null>(null);
//   const [error, setError] = useState("");

//   const { id } = params;

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         const response = await fetch(`https://tobacco-backend.onrender.com/api/blog/${id}`, {
//           headers: {
//             Accept: "application/json",
//           },
//           cache: "no-store",
//         });

//         if (!response.ok) {
//           throw new Error("Failed to fetch blog post");
//         }

//         const { data } = await response.json();
//         setBlog(data);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "An error occurred");
//       }
//     };
//     if (id) fetchBlog();
//   }, [id]);

//   if (error) return <div className="text-red-500 text-center">{error}</div>;
//   if (!blog) return <div className="text-center">Loading...</div>;

//   return (
//     <main className="min-h-screen bg-black">
//       <BlogPostHero
//         image={blog.coverImage.secure_url}
//         title={blog.title}
//         description={blog.subtitle}
//         author="Mr. Shah" // Replace with dynamic author if available
//         date={new Date(blog.createdAt).toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         })}
//         tag="Sustainable Methods" // Replace with dynamic tag if available
//       />

//       <div className="container mx-auto max-w-7xl p-4">
//         <div className="bg-white p-6 rounded">
//           {blog.contents.map((content, index) => (
//             <div key={index} className="mb-6">
//               <h2 className="text-xl font-bold mb-2">Section {index + 1}</h2>
//               <ReactQuill
//                 value={content}
//                 readOnly
//                 theme="snow"
//                 modules={{ toolbar: false }}
//                 className="bg-white"
//               />
//             </div>
//           ))}
//         </div>
//         {blog.images.length > 0 && (
//           <div className="mt-6">
//             <h2 className="text-xl font-bold text-white mb-4">Additional Images</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {blog.images.map((img, index) => (
//   <div key={index} className="relative w-full h-48 rounded overflow-hidden">
//     <Image
//       src={img.secure_url}
//       alt={`Blog image ${index + 1}`}
//       fill
//       className="object-cover rounded"
//     />
//   </div>
// ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <RelatedArticles currentArticleId={blog._id} relatedArticles={[]} />

//     </main>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import Head from "next/head";
// import { use } from "react";

// import BlogPostHero from "../../../../../components/blog/bloghero";
// import RelatedArticles from "../../../../../components/blog/relatedarticle";
// import "react-quill/dist/quill.snow.css";

// const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// interface BlogPost {
//   _id: string;
//   title: string;
//   subtitle: string;
//   content: string[]; // Changed to match backend
//   coverImage: { secure_url: string };
//   images: { secure_url: string }[];
//   createdAt: string;
//   updatedAt: string;
//   author?: string; // Optional to handle missing data
//   tags?: string[]; // Optional to handle missing data
// }

// interface Article {
//   id: string;
//   image: string;
//   title: string;
//   description: string;
//   author: string;
//   date: string;
// }

// export default function IndividualBlogPage({ params }: { params: Promise<{ id: string }> }) {
//   const [blog, setBlog] = useState<BlogPost | null>(null);
//   const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
//   const [error, setError] = useState<string>("");

//   const { id } = use(params);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         const response = await fetch(`https://tobacco-backend.onrender.com/api/blog/${id}`, {
//           headers: { Accept: "application/json" },
//           cache: "force-cache",
//         });

//         if (!response.ok) {
//           throw new Error(`Failed to fetch blog post: ${response.status} ${response.statusText}`);
//         }

//         const { data }: { data: BlogPost } = await response.json();
        
//         // Sanitize malformed content (e.g., JSON strings in content array)
//         const sanitizedContent = data.content.map((item) => {
//           try {
//             // Check if item is a JSON string like "[...]"
//             if (item.startsWith("[") && item.endsWith("]")) {
//               const parsed = JSON.parse(item);
//               return Array.isArray(parsed) ? parsed[0] : item;
//             }
//             return item;
//           } catch {
//             return item; // Fallback to original content if parsing fails
//           }
//         });

//         setBlog({ ...data, content: sanitizedContent });

//         // Fetch related articles
//         const relatedResponse = await fetch(
//           `https://tobacco-backend.onrender.com/api/blog?exclude=${id}`,
//           { cache: "force-cache" }
//         );
//         if (!relatedResponse.ok) {
//           console.warn(`Failed to fetch related articles: ${relatedResponse.status}`);
//           setRelatedArticles([]);
//           return;
//         }
//         const { data: relatedData }: { data: BlogPost[] } = await relatedResponse.json();

//         const mappedArticles: Article[] = relatedData.map((post) => ({
//           id: post._id,
//           image: post.coverImage.secure_url,
//           title: post.title,
//           description: post.subtitle,
//           author: post.author || "Unknown Author",
//           date: new Date(post.createdAt).toLocaleDateString("en-US", {
//             year: "numeric",
//             month: "long",
//             day: "numeric",
//           }),
//         }));
//         setRelatedArticles(mappedArticles);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "An error occurred while fetching the blog post");
//       }
//     };
//     if (id) fetchBlog();
//   }, [id]);

//   if (error)
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="text-red-500 text-center">
//           {error}
//           <button
//             onClick={() => window.location.reload()}
//             aria-label="Retry loading blog post"
//             className="ml-4 text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   if (!blog) return <div className="text-center text-white bg-black min-h-screen">Loading...</div>;

//   return (
//     <main className="min-h-screen bg-black">
//       <Head>
//         <title>{blog.title}</title>
//         <meta name="description" content={blog.subtitle} />
//         <meta property="og:image" content={blog.coverImage.secure_url} />
//       </Head>

//       <BlogPostHero
//         image={blog.coverImage.secure_url}
//         title={blog.title}
//         description={blog.subtitle}
//         author={blog.author || "Mr. Shah"}
//         date={new Date(blog.createdAt).toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         })}
//         tag={blog.tags?.[0] || "General"}
//       />

//       <div className="container mx-auto max-w-7xl p-4">
//         <div className="bg-white p-6 rounded">
//           {blog.content.length === 0 ? (
//             <p className="text-gray-500">No content available for this blog.</p>
//           ) : (
//             blog.content.map((content, index) => (
//               <div key={index} className="mb-6">
//                 <h2 className="text-xl font-bold mb-2">Section {index + 1}</h2>
//                 <ReactQuill
//                   value={content}
//                   readOnly
//                   theme="snow"
//                   modules={{ toolbar: false }}
//                   className="bg-white"
//                 />
//               </div>
//             ))
//           )}
//         </div>
//         {blog.images.length > 0 && (
//           <div className="mt-6">
//             <h2 className="text-xl font-bold text-white mb-4">Additional Images</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {blog.images.map((img, index) => (
//                 <div key={index} className="relative w-full h-48 rounded overflow-hidden">
//                   <Image
//                     src={img.secure_url}
//                     alt={`Blog image ${index + 1}`}
//                     fill
//                     className="object-cover rounded"
//                     placeholder="blur"
//                     blurDataURL="/placeholder-image.jpg"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <RelatedArticles currentArticleId={blog._id} relatedArticles={relatedArticles} />
//     </main>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page