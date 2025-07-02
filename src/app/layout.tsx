import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "../../components/Navbar";

import { Saira } from "next/font/google";

const saira = Saira({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"], // pick weights you need
    style: ["normal"],
    display: "swap",
})

// const geistSans = Geist({
//     variable: "--font-geist-sans",
//     subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//     variable: "--font-geist-mono",
//     subsets: ["latin"],
// });

export const metadata: Metadata = {
    title: "TobaccoWorld",
    description: "Tobacco product showcase website",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${saira.className} antialiased`}
            >
                <NavBar />
                {children}
            </body>
        </html>
    );
}
