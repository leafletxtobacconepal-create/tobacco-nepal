import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/abouthero.png"
          alt="Tobacco fields background"
          fill
          className="object-cover"
         style={{ objectFit: 'cover' }}
          priority
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-[#EAB308] mb-6 font-['Poppins']">
          Our Story
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-['Montserrat']">
          Crafting premium tobacco experiences for over a century, rooted in tradition and excellence.
        </p>
      </div>
    </section>
  )
}
