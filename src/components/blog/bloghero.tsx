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

export default function BlogPostHero({ image, title, description, author, date }: BlogPostHeroProps) {
  const router = useRouter();

  const handleBackClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/blog");
  };

  return (
    <section className="relative w-full min-h-[85vh] flex flex-col justify-end overflow-hidden">
      {/* Background image — visible but with bottom fade */}
      <Image
        src={image || "/placeholder.svg"}
        alt="Hero Background"
        fill
        className="object-cover object-center brightness-[0.55]"
        priority
      />

      {/* Only a strong bottom-to-top gradient so text is readable but image is visible */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#EAB308 1px, transparent 1px), linear-gradient(90deg, #EAB308 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Back button */}
      <div className="absolute top-6 left-6 md:left-12 z-20">
        <Link
          href="/blog"
          onClick={handleBackClick}
          className="group inline-flex items-center gap-2 text-white hover:text-[#EAB308] transition-all duration-300 text-sm font-semibold drop-shadow-md"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 group-hover:border-[#EAB308]/40 transition-colors duration-300">
            <ArrowLeft className="w-4 h-4" />
          </span>
          Back to Blog
        </Link>
      </div>

      {/* Content — bottom-aligned, left-aligned editorial style */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-16 pb-16 md:pb-24 pt-32">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-[2px] bg-[#EAB308]" />
          <span className="text-[#EAB308] text-[11px] font-black tracking-[0.35em] uppercase">Article</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight max-w-4xl mb-6 tracking-tight">
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p className="text-white/80 text-base md:text-xl max-w-2xl leading-relaxed mb-10 font-normal">
            {description}
          </p>
        )}

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#EAB308]/15 flex items-center justify-center flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#EAB308">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
            </div>
            <span className="text-[#EAB308] text-sm font-semibold">{author}</span>
          </div>

          <div className="w-[1px] h-4 bg-white/10 hidden md:block" />

          <div className="flex items-center gap-2 text-white/35 text-sm">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{date}</span>
          </div>
        </div>

        {/* Bottom scrim line */}
        <div className="mt-12 h-[1px] w-full bg-gradient-to-r from-[#EAB308]/30 via-white/5 to-transparent" />
      </div>
    </section>
  );
}