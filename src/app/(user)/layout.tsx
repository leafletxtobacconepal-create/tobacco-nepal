import NavBar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { Poppins } from "next/font/google";
import "@/app/(user)/globals.css"

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"], // customize weights as needed
    style: ["normal"],
    display: "swap",
});

export const metadata = {
    title: "TobaccoWorld",
    description: "Tobacco product showcase website",
    icons:{
        icon:"/favicon.ico"
    }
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