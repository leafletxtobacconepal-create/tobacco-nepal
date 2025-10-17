// import Image from "next/image";

// interface BlogContentSectionProps {
//   heading: string;
//   content: string;
//   image: string;
//   imagePosition: "left" | "right";
// }

// export default function BlogContentSection({ heading, content, image, imagePosition }: BlogContentSectionProps) {
//   const isImageRight = imagePosition === "right";

//   return (
//     <section className="py-12 md:py-16 lg:py-20">
//       <div
//         className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
//           isImageRight ? "md:grid-flow-col" : "md:grid-flow-col-dense"
//         }`}
//       >
//         <div className={`${isImageRight ? "order-1 md:order-1" : "order-1 md:order-2"}`}>
//           <h2 className="text-3xl md:text-4xl font-bold text-[#FF7700] mb-6">{heading}</h2>
//           <div className="space-y-6">
//             <div
//               className="text-[#ffff] text-base md:text-lg leading-relaxed
//                 /* THIS IS THE KEY FIX - Style the HTML elements inside the content */
                
//                 /* Heading Styles */
//                 [&_h1]:text-3xl [&_h1]:md:text-4xl [&_h1]:font-bold [&_h1]:text-[#FF7700] [&_h1]:mb-6 [&_h1]:mt-8 [&_h1]:leading-tight
//                 [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:text-[#FF7700] [&_h2]:mb-5 [&_h2]:mt-7 [&_h2]:leading-tight
//                 [&_h3]:text-xl [&_h3]:md:text-2xl [&_h3]:font-bold [&_h3]:text-[#EAB308] [&_h3]:mb-4 [&_h3]:mt-6 [&_h3]:leading-tight
//                 [&_h4]:text-lg [&_h4]:md:text-xl [&_h4]:font-bold [&_h4]:text-[#EAB308] [&_h4]:mb-3 [&_h4]:mt-5
//                 [&_h5]:text-base [&_h5]:md:text-lg [&_h5]:font-bold [&_h5]:text-[#EAB308] [&_h5]:mb-2 [&_h5]:mt-4
//                 [&_h6]:text-sm [&_h6]:md:text-base [&_h6]:font-bold [&_h6]:text-[#EAB308] [&_h6]:mb-2 [&_h6]:mt-3
                
//                 /* Paragraph Styles */
//                 [&_p]:text-white [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-base [&_p]:md:text-lg
                
//                 /* List Styles */
//                 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:text-white [&_ul]:space-y-2
//                 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:text-white [&_ol]:space-y-2
//                 [&_li]:text-white [&_li]:leading-relaxed [&_li]:text-base [&_li]:md:text-lg
//                 [&_ul_li]:marker:text-[#FF7700]
//                 [&_ol_li]:marker:text-[#FF7700] [&_ol_li]:marker:font-bold
                
//                 /* Nested Lists */
//                 [&_ul_ul]:mt-2 [&_ul_ul]:mb-2 [&_ul_ul]:text-sm [&_ul_ul]:md:text-base
//                 [&_ol_ol]:mt-2 [&_ol_ol]:mb-2 [&_ol_ol]:text-sm [&_ol_ol]:md:text-base
                
//                 /* Blockquote Styles */
//                 [&_blockquote]:border-l-4 [&_blockquote]:border-[#FF7700] [&_blockquote]:pl-4 [&_blockquote]:md:pl-6
//                 [&_blockquote]:italic [&_blockquote]:text-[#EAB308] [&_blockquote]:bg-gray-900/30
//                 [&_blockquote]:py-3 [&_blockquote]:md:py-4 [&_blockquote]:my-6 [&_blockquote]:rounded-r-lg
//                 [&_blockquote]:text-base [&_blockquote]:md:text-lg
                
//                 /* Code Styles */
//                 [&_code]:bg-gray-800 [&_code]:text-[#EAB308] [&_code]:px-2 [&_code]:py-1 
//                 [&_code]:rounded [&_code]:text-sm [&_code]:font-mono
//                 [&_pre]:bg-gray-900 [&_pre]:text-white [&_pre]:p-3 [&_pre]:md:p-4 [&_pre]:rounded-lg 
//                 [&_pre]:overflow-x-auto [&_pre]:my-4 [&_pre]:border [&_pre]:border-gray-700
//                 [&_pre_code]:bg-transparent [&_pre_code]:text-white [&_pre_code]:p-0
                
//                 /* Link Styles */
//                 [&_a]:text-[#EAB308] [&_a]:underline [&_a]:decoration-[#EAB308] 
//                 [&_a]:underline-offset-2 [&_a]:transition-all [&_a]:duration-200
//                 hover:[&_a]:text-[#FF7700] hover:[&_a]:decoration-[#FF7700]
//                 [&_a]:hover:bg-[#FF7700]/10 [&_a]:hover:px-1 [&_a]:hover:rounded
                
//                 /* Text Formatting */
//                 [&_strong]:font-bold [&_strong]:text-white
//                 [&_em]:italic [&_em]:text-gray-200
//                 [&_s]:line-through [&_s]:text-gray-400
//                 [&_del]:line-through [&_del]:text-gray-400
//                 [&_ins]:underline [&_ins]:text-[#EAB308]
//                 [&_mark]:bg-[#EAB308] [&_mark]:text-black [&_mark]:px-1 [&_mark]:rounded
                
//                 /* Table Styles */
//                 [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:text-white
//                 [&_table]:border [&_table]:border-gray-700 [&_table]:rounded-lg [&_table]:overflow-hidden
//                 [&_th]:bg-[#FF7700] [&_th]:text-white [&_th]:font-bold [&_th]:p-2 [&_th]:md:p-3 [&_th]:text-left
//                 [&_td]:p-2 [&_td]:md:p-3 [&_td]:border-t [&_td]:border-gray-700 [&_td]:text-white
//                 [&_tr:nth-child(even)]:bg-gray-900/20
                
//                 /* Horizontal Rule */
//                 [&_hr]:border-0 [&_hr]:h-px [&_hr]:bg-gradient-to-r [&_hr]:from-transparent 
//                 [&_hr]:via-[#FF7700] [&_hr]:to-transparent [&_hr]:my-6 [&_hr]:md:my-8
                
//                 /* Text Alignment Classes from TipTap */
//                 [&_*[style*='text-align: left']]:text-left
//                 [&_*[style*='text-align: center']]:text-center
//                 [&_*[style*='text-align: right']]:text-right
//                 [&_*[style*='text-align: justify']]:text-justify
//               "
//               dangerouslySetInnerHTML={{ __html: content }}
//             />
//           </div>
//         </div>
//         <div className={`${isImageRight ? "order-2 md:order-2" : "order-2 md:order-1"}`}>
//           <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-xl">
//             <Image 
//               src={image} 
//               alt={heading} 
//               fill 
//               className="object-cover transition-transform duration-300 hover:scale-105" 
              
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import Image from "next/image";

interface BlogContentSectionProps {
  heading: string;
  content: string;
  images: Array<{
    secure_url: string;
    publicId: string;
    _id: string;
  }>;
  imagePosition: "left" | "right";
}

export default function BlogContentSection({ heading, content, images, imagePosition }: BlogContentSectionProps) {
  const isImageRight = imagePosition === "right";

  return (
    <section className="pt-24 pb-12">
      
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center  ${
          isImageRight ? "md:grid-flow-col" : "md:grid-flow-col-dense"
        }`}
      >
        <div className={`${isImageRight ? "order-1 md:order-1" : "order-1 md:order-2"} h-full`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#FF7700] mb-6">{heading}</h2>
          <div className="space-y-6">
            <div
              className="text-[#ffff] text-base md:text-lg leading-relaxed text-justify 
                /* Style the HTML elements inside the content */
                [&_h1]:text-3xl [&_h1]:md:text-4xl [&_h1]:font-bold [&_h1]:text-[#FF7700] [&_h1]:mb-6 [&_h1]:mt-8 [&_h1]:leading-tight
                [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:text-[#FF7700] [&_h2]:mb-5 [&_h2]:mt-7 [&_h2]:leading-tight
                [&_h3]:text-xl [&_h3]:md:text-2xl [&_h3]:font-bold [&_h3]:text-[#EAB308] [&_h3]:mb-4 [&_h3]:mt-6 [&_h3]:leading-tight
                [&_h4]:text-lg [&_h4]:md:text-xl [&_h4]:font-bold [&_h4]:text-[#EAB308] [&_h4]:mb-3 [&_h4]:mt-5
                [&_h5]:text-base [&_h5]:md:text-lg [&_h5]:font-bold [&_h5]:text-[#EAB308] [&_h5]:mb-2 [&_h5]:mt-4
                [&_h6]:text-sm [&_h6]:md:text-base [&_h6]:font-bold [&_h6]:text-[#EAB308] [&_h6]:mb-2 [&_h6]:mt-3
                [&_p]:text-white [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-base [&_p]:md:text-lg
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:text-white [&_ul]:space-y-2
                [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:text-white [&_ol]:space-y-2
                [&_li]:text-white [&_li]:leading-relaxed [&_li]:text-base [&_li]:md:text-lg
                [&_ul_li]:marker:text-[#FF7700]
                [&_ol_li]:marker:text-[#FF7700] [&_ol_li]:marker:font-bold
                [&_ul_ul]:mt-2 [&_ul_ul]:mb-2 [&_ul_ul]:text-sm [&_ul_ul]:md:text-base
                [&_ol_ol]:mt-2 [&_ol_ol]:mb-2 [&_ol_ol]:text-sm [&_ol_ol]:md:text-base
                [&_blockquote]:border-l-4 [&_blockquote]:border-[#FF7700] [&_blockquote]:pl-4 [&_blockquote]:md:pl-6
                [&_blockquote]:italic [&_blockquote]:text-[#EAB308] [&_blockquote]:bg-gray-900/30
                [&_blockquote]:py-3 [&_blockquote]:md:py-4 [&_blockquote]:my-6 [&_blockquote]:rounded-r-lg
                [&_blockquote]:text-base [&_blockquote]:md:text-lg
                [&_code]:bg-gray-800 [&_code]:text-[#EAB308] [&_code]:px-2 [&_code]:py-1 
                [&_code]:rounded [&_code]:text-sm [&_code]:font-mono
                [&_pre]:bg-gray-900 [&_pre]:text-white [&_pre]:p-3 [&_pre]:md:p-4 [&_pre]:rounded-lg 
                [&_pre]:overflow-x-auto [&_pre]:my-4 [&_pre]:border [&_pre]:border-gray-700
                [&_pre_code]:bg-transparent [&_pre_code]:text-white [&_pre_code]:p-0
                [&_a]:text-[#EAB308] [&_a]:underline [&_a]:decoration-[#EAB308] 
                [&_a]:underline-offset-2 [&_a]:transition-all [&_a]:duration-200
                hover:[&_a]:text-[#FF7700] hover:[&_a]:decoration-[#FF7700]
                [&_a]:hover:bg-[#FF7700]/10 [&_a]:hover:px-1 [&_a]:hover:rounded
                [&_strong]:font-bold [&_strong]:text-white
                [&_em]:italic [&_em]:text-gray-200
                [&_s]:line-through [&_s]:text-gray-400
                [&_del]:line-through [&_del]:text-gray-400
                [&_ins]:underline [&_ins]:text-[#EAB308]
                [&_mark]:bg-[#EAB308] [&_mark]:text-black [&_mark]:px-1 [&_mark]:rounded
                [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:text-white
                [&_table]:border [&_table]:border-gray-700 [&_table]:rounded-lg [&_table]:overflow-hidden
                [&_th]:bg-[#FF7700] [&_th]:text-white [&_th]:font-bold [&_th]:p-2 [&_th]:md:p-3 [&_th]:text-left
                [&_td]:p-2 [&_td]:md:p-3 [&_td]:border-t [&_td]:border-gray-700 [&_td]:text-white
                [&_tr:nth-child(even)]:bg-gray-900/20
                [&_hr]:border-0 [&_hr]:h-px [&_hr]:bg-gradient-to-r [&_hr]:from-transparent 
                [&_hr]:via-[#FF7700] [&_hr]:to-transparent [&_hr]:my-6 [&_hr]:md:my-8
                [&_*[style*='text-align: left']]:text-left
                [&_*[style*='text-align: center']]:text-center
                [&_*[style*='text-align: right']]:text-right
                [&_*[style*='text-align: justify']]:text-justify
              "
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        </div>
        <div className={`${isImageRight ? "order-2 md:order-2" : "order-2 md:order-1"}`}>
          <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-xl">
            <Image 
              src={images[0]?.secure_url || "/images/about.png"} 
              alt={heading} 
              fill 
              className="object-cover transition-transform duration-300 hover:scale-105" 
            />
          </div>
        </div>
      </div>

      {/* Image Gallery Section */}
      {images.length > 0 && (
        <div className="mt-12">
          <h3 className="text-2xl md:text-3xl font-bold text-[#FF7700] mb-8">Blog Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((img, index) => (
              <div
                key={img._id}
                className="relative w-full h-48 md:h-64 rounded-lg overflow-hidden shadow-lg"
              >
                <Image
                  src={img.secure_url || "/placeholder.svg"}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}