import Image from "next/image"

export default function HeroSection() {
  return (
		<section className="max-w-7xl mx-auto relative h-[60vh] md:max-h-[600px] flex items-center justify-center overflow-hidden border-b border-white">
			{/* Background Image */}
			<div className="absolute inset-0">
				<Image
					src="/images/abouthero.png"
					alt="Tobacco fields background"
					fill
					className="object-cover brightness-[0.8] md:brightness-[0.8] blur-xs"
					style={{ objectFit: "cover" }}
					priority
				/>
			</div>

			{/* Content */}
			<div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
				<h1 className="text-5xl md:text-[55px] font-bold text-[#BE6B22] mb-6 font-['Poppins'] text-shadow-md text-shadow-[#6e390b]">
					Our Story
				</h1>
				<p className="text-xl md:text-2xl text-[#EAB308] leading-relaxed font-['Poppins']">
					Crafting premium tobacco experiences for over a century, rooted in
					tradition and excellence.
				</p>
			</div>
		</section>
	);
}
