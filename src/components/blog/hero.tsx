import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-black overflow-hidden min-h-[65vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/bloghero.png"
          alt="Tobacco fields background"
          fill
          className="object-cover brightness-[0.55]"
          priority
        />
        {/* Layered gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20" />
      </div>

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#EAB308 1px, transparent 1px), linear-gradient(90deg, #EAB308 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-16 py-28 md:py-36">
        {/* Eyebrow label */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-[2px] bg-[#EAB308]" />
          <span className="text-[#EAB308] text-[11px] font-black tracking-[0.35em] uppercase">
            Insights &amp; Stories
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-7xl md:text-[9rem] font-black text-white leading-none tracking-tight mb-6">
          Our{" "}
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #EAB308 0%, #DF954E 50%, #EAB308 100%)",
            }}
          >
            Blog
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-white/50 text-base md:text-lg max-w-xl leading-relaxed font-light">
          Experience the journey from farm to finished product through
          captivating visuals of our photography, practices, and production.
        </p>

        {/* Bottom detail line */}
        <div className="mt-14 flex items-center gap-4 max-w-xs">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#EAB308] to-transparent" />
          <span className="text-[#EAB308]/40 text-[10px] tracking-[0.3em] uppercase whitespace-nowrap">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
