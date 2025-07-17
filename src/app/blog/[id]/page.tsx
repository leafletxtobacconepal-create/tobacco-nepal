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


import React from 'react'

const BlogIndividualPage = () => {
  return (
    <div>BlogIndividualPage</div>
  )
}

export default BlogIndividualPage