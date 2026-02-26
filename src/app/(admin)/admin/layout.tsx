import { Saira } from "next/font/google";
import Sidebar from "../../../components/admin/Sidebar";
import AdminToastProvider from "../../../components/admin/AdminToastProvider";
import "@/app/(user)/globals.css"

const saira = Saira({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

export const metadata = {
  title: "Tobacco Nepal Admin",
  description: "Admin panel for TobaccoNepal",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${saira.className} antialiased bg-[#121212] flex`}>
      <Sidebar />
      <main className="flex-1">{children}</main>
      <AdminToastProvider />
    </div>
  );
}