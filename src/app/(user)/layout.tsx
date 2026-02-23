"use client";

import NavBar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import AgeVerification from "../../components/AgeVerification";
import { Poppins } from "next/font/google";
import "@/app/(user)/globals.css";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"], // customize weights as needed
	style: ["normal"],
	display: "swap",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className={`${poppins.className} antialiased bg-[#121212]`}>
			<AgeVerification />
			<NavBar />
			<main>{children}</main>
			<Footer />
		</div>
	);
}
