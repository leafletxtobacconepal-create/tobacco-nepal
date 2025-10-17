import NavBar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { Poppins, Saira } from "next/font/google";
import "@/app/(user)/globals.css"

// const saira = Saira({
//     subsets: ["latin"],
//     weight: ["400", "500", "600", "700"],
//     style: ["normal"],
//     display: "swap",
// });

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    style: ["normal"],
    display: "swap",
});

export const metadata = {
    title: "TobaccoWorld",
    description: "Tobacco product showcase website",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${poppins.className} antialiased bg-[#121212]`}>
                <NavBar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}