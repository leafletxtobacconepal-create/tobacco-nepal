"use client";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface BlogPostHeroProps {
  image: string;
  title: string;
  description: string;
  author: string;
  date: string;
  tag: string;
}

export default function BlogPostHero({ image, title, description, author, date, tag }: BlogPostHeroProps) {
  const router = useRouter();

 
  const handleBackClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/blog");
  };

  return (
    <section className="relative w-full h-[calc(100vh-64px)]  overflow-hidden mx-auto">
      <Image
        src={image || "/placeholder.svg"}
        alt="Hero Background"
        fill
        className="object-cover object-center brightness-[0.4] blur-[6px]"
        priority
      />
      
      <div className="absolute inset-0 z-10">
       
        <div className="absolute top-4 left-4 z-20">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#EAB308] hover:text-[#F59E0B] transition-colors font-medium  px-3 py-2 rounded-lg backdrop-blur-sm cursor-pointer"
            onClick={handleBackClick}
          >
            <ArrowLeft className="w-5 h-5" />
            Back To Blog
          </Link>
        </div>

        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-16">
          <h1
            className="text-4xl md:text-6xl font-bold text-[#FF7700] mb-4 leading-tight"
            style={{ userSelect: "none" }}
          >
            {title}
          </h1>
          <p className="text-[#EAB308] text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm md:text-base">
            <div className="flex items-center gap-2 text-[#DFAB0B]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#DFAB0B" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
              <span>{author}</span>
            </div>
            <span
              className="bg-[#51400A] text-[#FFC100] px-3 py-1 text-sm font-medium"
              style={{ borderRadius: "15px" }}
            >
              {tag}
            </span>
            <span className="text-[#91700B]">{date}</span>
          </div>
        </div>
      </div>
    </section>
  );
}