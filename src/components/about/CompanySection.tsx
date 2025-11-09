"use client";

import Image from "next/image";
import { useCountUp } from "react-countup";
import React, { useEffect, useRef } from "react";

export default function CompanySection() {
	const sectionRef = useRef<HTMLDivElement>(null);

	// Refs for each counter
	const count1Ref = useRef<HTMLDivElement>(null);
	const count2Ref = useRef<HTMLDivElement>(null);
	const count3Ref = useRef<HTMLDivElement>(null);



	// Initialize countUp with scrollSpy (mobile-safe)
	const { start: start1 } = useCountUp({
		ref: count1Ref as React.RefObject<HTMLElement>,
		end: 10,
		duration: 1,
		suffix: "+",
		enableScrollSpy: true,
		scrollSpyDelay: 200,
		scrollSpyOnce: true,
	});

	const { start: start2 } = useCountUp({
		ref: count2Ref as React.RefObject<HTMLElement>,
		end: 50,
		duration: 2,
		suffix: "+",
		enableScrollSpy: true,
		scrollSpyDelay: 300,
		scrollSpyOnce: true,
	});

	const { start: start3 } = useCountUp({
		ref: count3Ref as React.RefObject<HTMLElement>,
		end: 1000,
		duration: 4,
		suffix: "+",
		enableScrollSpy: true,
		scrollSpyDelay: 0,
		scrollSpyOnce: true,
	});

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					// Start all counters when section is 30% visible
					start1();
					start2();
					start3();
					observer.unobserve(entry.target);
				}
			},
			{
				threshold: 0.3, // Trigger earlier on mobile
				rootMargin: "0px 0px -50px 0px",
			}
		);

		if (sectionRef.current) {
			observer.observe(sectionRef.current);
		}

		return () => {
			if (sectionRef.current) {
				observer.unobserve(sectionRef.current);
			}
		};
	}, [start1, start2, start3]);

	return (
		<section
			className="py-20 bg-black"
			ref={sectionRef}
		>
			<div className="max-w-[1600px] mx-auto">
				<div className="flex flex-col md:flex-row">
					<div className="space-y-8 px-6 md:w-1/2">
						<h2 className="text-4xl md:text-5xl font-bold text-[#EAB308] font-['Poppins'] text-center">
							Uccha Himal Product
						</h2>

						<div className="space-y-6 text-gray-300">
							<p className="text-[18px] leading-relaxed text-justify">
								Welcome to{" "}
								<b>
									<u>Uchha Himal Product Pvt Ltd</u>
								</b>
								, a trusted name in Nepal’s tobacco industry. Founded with a
								vision to blend tradition and innovation, we craft premium
								tobacco products that reflect excellence and authenticity.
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
					<div className="relative md:w-1/2">
						<div className="rounded-2xl p-1">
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

				<div className="w-full px-6 py-10 text-lg md:text-xl">
					<p className="text-white leading-relaxed font-bold text-center">
						Uchha Himal Product Pvt Ltd — where quality meets craftsmanship, and
						tradition embraces innovation.
					</p>
				</div>



				{/* Statistics */}
				<div className="grid grid-cols-3 gap-4 p-6 bg-[#1F1F1F] w-full">
					<div className="text-center">
						<div
							ref={count1Ref}
							className="text-3xl md:text-5xl font-bold text-[#EAB308] mb-2"
						>
							0+
						</div>
						<div className="text-sm text-gray-400 leading-tight">
							Years of Excellence
						</div>
					</div>

					<div className="text-center">
						<div
							ref={count2Ref}
							className="text-3xl md:text-5xl font-bold text-[#EAB308] mb-2"
						>
							0+
						</div>
						<div className="text-sm text-gray-400 leading-tight">
							Countries Served
						</div>
					</div>

					<div className="text-center">
						<div
							ref={count3Ref}
							className="text-3xl md:text-5xl font-bold text-[#EAB308] mb-2"
						>
							0+
						</div>
						<div className="text-sm text-gray-400 leading-tight">Employees</div>
					</div>
				</div>
			</div>
		</section>
	);
}
