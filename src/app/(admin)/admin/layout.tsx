import { Saira } from "next/font/google";
import Sidebar from "../../../../components/admin/Sidebar";
import "@/app/(user)/globals.css"

const saira = Saira({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

export const metadata = {
  title: "TobaccoWorld Admin",
  description: "Admin panel for TobaccoWorld",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${saira.className} antialiased bg-[#121212]`}>
        <div className="flex">
          <Sidebar />
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}