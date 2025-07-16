// import Image from "next/image";

// interface ArticleCardProps {
//   image: string;
//   title: string;
//   description: string;
//   author: string;
//   date: string;
// }

// export default function ArticleCard({ image, title, description, author, date }: ArticleCardProps) {
//   return (
//     <div className="bg-black rounded-lg overflow-hidden border border-gray-800">
//       <div className="relative h-48">
//         <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
//       </div>
//       <div className="p-6">
//         <div className="mb-2">
//           <span className="bg-[#51400A] text-[#FFC100] px-3 py-1 rounded text-sm font-medium">Sustainable Methods</span>
//         </div>
//         <div className="flex items-center gap-2 mb-4 text-sm">
//           <svg width="20" height="20" viewBox="0 0 24 24" fill="#DFAB0B" xmlns="http://www.w3.org/2000/svg">
//             <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
//           </svg>
//           <span className="text-[#DFAB0B]">{author}</span>
//           <span className="ml-auto text-[#91700B]">{date}</span>
//         </div>

//         <h3 className="text-[#FFFFFF] text-xl font-bold mb-3">{title}</h3>

//         <p className="text-[#C28957] text-sm leading-relaxed mb-6">{description}</p>

//         <button className="border border-[#EAB308] text-[#EAB308] px-6 py-2 rounded hover:bg-[#EAB308] hover:text-black transition-colors duration-200">
//           Learn More
//         </button>
//       </div>
//     </div>
//   );
// }


import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  image: string;
  title: string;
  description: string;
  author: string;
  date: string;
  id: number;
}

export default function ArticleCard({ image, title, description, author, date, id }: ArticleCardProps) {
  return (
    <div className="bg-black rounded-lg overflow-hidden border border-gray-800">
      <div className="relative h-48">
        <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
      </div>
      <div className="p-6">
        <div className="mb-6">

<span
  className="bg-[#51400A] text-[#FFC100] px-3 py-1 text-sm font-medium "
  style={{ borderRadius: "15px" }}
>
  Sustainable Methods
</span>


        </div>
        <div className="flex items-center gap-2 mb-4 text-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#DFAB0B" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
          <span className="text-[#DFAB0B]">{author}</span>
          <span className="ml-auto text-[#91700B]">{date}</span>
        </div>

        <h3 className="text-[#FFFFFF] text-xl font-bold mb-3">{title}</h3>

        <p className="text-[#C28957] text-sm leading-relaxed mb-6">{description}</p>

        <Link href={`/blog/${id}`}>
          <button className="border border-[#EAB308] text-[#EAB308] px-6 py-2 rounded hover:bg-[#EAB308] hover:text-black transition-colors duration-200">
            Learn More
          </button>
        </Link>
      </div>
    </div>
  );
}