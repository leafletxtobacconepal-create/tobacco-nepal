import { Award, Leaf, Lightbulb } from "lucide-react";

const values = [
	{
		icon: Award,
		title: "Quality Assurance",
		description:
			"We ensure top quality in every tobacco product, earning customer trust and satisfaction.",
	},
	{
		icon: Lightbulb,
		title: "Innovation and Technology",
		description:
			"We use advanced manufacturing technologies to improve quality and efficiency.",
	},
	{
		icon: Leaf,
		title: "Sustainable Development",
		description:
			"We promote responsible growth by reducing environmental impact and building a greener future.",
	},
];

export default function CoreValuesSection() {
	return (
		<section className="py-20 bg-black">
			<div className="max-w-[1600px] mx-auto px-6">
				{/* Header */}
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-bold text-[#EAB308] mb-6 font-['Poppins']">
						Our Core Principles
					</h2>
				</div>

				{/* Values Grid */}
				<div className="flex flex-col md:flex-row gap-8">
					{values.map((value, index) => (
						<div
							key={index}
							className="text-center group hover:transform hover:scale-105 transition-all duration-300"
						>
							{/* Icon */}
							<div className="relative mb-6 mx-auto w-20 h-20">
								<div className="absolute inset-0 bg-[#D2863C] rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-[#EAB308]/30 transition-all duration-300">
									<value.icon className="w-10 h-10 text-white" />
								</div>
							</div>

							{/* Content */}
							<div className="space-y-4">
								<h3 className="text-2xl font-bold text-[#EAB308] font-['Poppins'] group-hover:text-[#F59E0B] transition-colors">
									{value.title}
								</h3>
								<p className="text-gray-300 leading-relaxed">
									{value.description}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
