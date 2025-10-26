import Image from "next/image"

export default function CompanySection() {
  return (
		<section className="py-20 bg-black">
			<div className="max-w-[1600px] mx-auto">
				<div className="flex flex-col md:flex-row">
					<div className="space-y-8 px-6 md:flex-1/2">
						<h2 className="text-4xl md:text-5xl font-bold text-[#EAB308] font-['Poppins'] text-center">
							Uccha Himal Product
						</h2>

						<div className="space-y-6 text-gray-300">
							<p className="text-[18px] leading-relaxed text-justify">
								Welcome to <b><u>Uchha Himal Product Pvt Ltd</u></b>, a trusted name in
								Nepal’s tobacco industry. Founded with a vision to blend
								tradition and innovation, we craft premium tobacco products that
								reflect excellence and authenticity.
							</p>

							<p className="text-[18px] leading-relaxed text-justify">
								Guided by integrity and a commitment to quality, we source the
								finest tobacco leaves and use advanced manufacturing processes
								to deliver products that meet the highest standards.
							</p>
							<p className="text-[18px] leading-relaxed text-justify">
								For us, tobacco craftsmanship is an art — one that connects
								culture, heritage, and innovation. As we grow, we remain
								committed to sustainability, employee well-being, and community
								responsibility.
							</p>
						</div>
					</div>

					{/* Image */}
					<div className="relative md:flex-1/2">
						<div className=" rounded-2xl p-1">
							<div className="">
								<Image
									src="/images/about.png"
									alt="Tobacco processing facility"
									width={600}
									height={400}
									className="w-full h-auto object-cover rounded-lg"
								/>
							</div>
						</div>
					</div>
				</div>

				<div className="w-full px-6 py-10 text-lg md:text-xl">
					<p className=" text-white leading-relaxed font-bold text-center">
						Uchha Himal Product Pvt Ltd — where quality meets craftsmanship, and
						tradition embraces innovation.
					</p>
				</div>

				{/* Statistics */}
				<div className="flex justify-around gap-4 p-6 bg-[#1F1F1F] w-full">
					<div className="text-center">
						<div className="text-3xl md:text-5xl font-bold text-[#EAB308] mb-2">
							10+
						</div>
						<div className="text-sm text-gray-400 leading-tight text-wrap">
							Years of Excellence
						</div>
					</div>
					<div className="text-center">
						<div className="text-3xl md:text-5xl font-bold text-[#EAB308] mb-2">
							50+
						</div>
						<div className="text-sm text-gray-400 leading-tight text-wrap">
							Countries Served
						</div>
					</div>
					<div className="text-center">
						<div className="text-3xl md:text-5xl font-bold text-[#EAB308] mb-2">
							1000+
						</div>
						<div className="text-sm text-gray-400 leading-tight text-wrap">Employees</div>
					</div>
				</div>
			</div>
		</section>
	);
}
