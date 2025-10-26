import Image from "next/image";

export default function Hero() {
  return (
		<section className="relative bg-black py-20 px-4 border-b border-[#E7E5E4] max-w-[1600px] mx-auto">

      {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/bloghero.png"
                alt="Tobacco fields background"
                fill
                className="object-cover brightness-[0.3] blur-xs"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>

			<div className="relative z-10 max-w-4xl mx-auto text-center">
				<h1 className="text-6xl md:text-7xl font-bold text-[#DF954E] mb-8">
					Blog
				</h1>
				<p className="text-[#EAB308] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
					Experience the journey from farm to finished product through
					captivating visuals of our photography, practices, and production.
				</p>
			</div>
		</section>
	);
}
