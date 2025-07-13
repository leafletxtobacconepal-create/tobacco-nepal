// import Image from "next/image"

// interface ArticleCardProps {
//   image: string
//   title: string
//   description: string
//   author: string
//   date: string
// }

// export default function ArticleCard({ image, title, description, author, date }: ArticleCardProps) {
//   return (
//     <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800">
//       <div className="relative h-48">
//         <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
//         <div className="absolute top-4 left-4">
//           <span className="bg-orange-500 text-black px-3 py-1 rounded text-sm font-medium">Sustainable Methods</span>
//         </div>
//       </div>

//       <div className="p-6">
//         <div className="flex items-center gap-2 mb-4 text-sm text-gray-400">
//           <span>👤</span>
//           <span>{author}</span>
//           <span className="ml-auto">{date}</span>
//         </div>

//         <h3 className="text-white text-xl font-bold mb-3">{title}</h3>

//         <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>

//         <button className="border border-orange-500 text-orange-500 px-6 py-2 rounded hover:bg-orange-500 hover:text-black transition-colors duration-200">
//           Learn More
//         </button>
//       </div>
//     </div>
//   )
// }
