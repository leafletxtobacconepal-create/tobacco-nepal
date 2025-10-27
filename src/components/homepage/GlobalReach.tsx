"use client";

import { useEffect, useRef } from "react";
import { useCountUp } from "react-countup";

interface GlobalReachStatsProps {
	stats: {
		countriesServed: number;
		continents: number;
		yearsOfExport: number;
		globalPartnerships: number;
	};
}

export default function GlobalReachStats({ stats }: GlobalReachStatsProps) {
	const sectionRef = useRef<HTMLDivElement>(null);

	// Refs for each counter
	const count1Ref = useRef<HTMLDivElement>(null);
	const count2Ref = useRef<HTMLDivElement>(null);
	const count3Ref = useRef<HTMLDivElement>(null);
	const count4Ref = useRef<HTMLDivElement>(null);

	// Initialize CountUp with scrollSpy (mobile-safe)
	const { start: start1 } = useCountUp({
		ref: count1Ref as React.RefObject<HTMLElement>,
		end: stats.countriesServed,
		duration: 2,
		suffix: "+",
		enableScrollSpy: true,
		scrollSpyDelay: 200,
		scrollSpyOnce: true,
	});

	const { start: start2 } = useCountUp({
		ref: count2Ref as React.RefObject<HTMLElement>,
		end: stats.continents,
		duration: 1,
		enableScrollSpy: true,
		scrollSpyDelay: 200,
		scrollSpyOnce: true,
	});

	const { start: start3 } = useCountUp({
		ref: count3Ref as React.RefObject<HTMLElement>,
		end: stats.yearsOfExport,
		duration: 1,
		suffix: "+",
		enableScrollSpy: true,
		scrollSpyDelay: 200,
		scrollSpyOnce: true,
	});

	const { start: start4 } = useCountUp({
		ref: count4Ref as React.RefObject<HTMLElement>,
		end: stats.globalPartnerships,
		duration: 1,
		suffix: "+",
		enableScrollSpy: true,
		scrollSpyDelay: 200,
		scrollSpyOnce: true,
	});

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					start1();
					start2();
					start3();
					start4();
					observer.unobserve(entry.target);
				}
			},
			{ threshold: 0.3, rootMargin: "0px 0px -50px 0px" }
		);

		if (sectionRef.current) {
			observer.observe(sectionRef.current);
		}

		return () => {
			if (sectionRef.current) observer.unobserve(sectionRef.current);
		};
	}, [start1, start2, start3, start4]);

	return (
		<div
			ref={sectionRef}
			className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
		>
			{/* Countries Served */}
			<div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
				<div
					ref={count1Ref}
					className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2"
				>
					0+
				</div>
				<div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">
					Countries Served
				</div>
			</div>

			{/* Continents */}
			<div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
				<div
					ref={count2Ref}
					className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2"
				>
					0
				</div>
				<div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">
					Continents
				</div>
			</div>

			{/* Years of Export */}
			<div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
				<div
					ref={count3Ref}
					className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2"
				>
					0+
				</div>
				<div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">
					Years of Export
				</div>
			</div>

			{/* Global Partners */}
			<div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
				<div
					ref={count4Ref}
					className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2"
				>
					0+
				</div>
				<div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">
					Global Partners
				</div>
			</div>
		</div>
	);
}
