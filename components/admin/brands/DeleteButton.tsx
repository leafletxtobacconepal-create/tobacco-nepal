// "use client";

// import { Trash2 } from "lucide-react";
// import { useRouter } from "next/navigation";

// interface DeleteButtonProps {
//   brandId: string;
// }

// export default function DeleteButton({ brandId }: DeleteButtonProps) {
//   const router = useRouter();

//   const handleDelete = async () => {
//     if (!confirm("Are you sure you want to delete this brand? This action cannot be undone.")) {
//       return;
//     }

//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//       if (!apiUrl) {
//         throw new Error("API URL is not defined");
//       }

//       const response = await fetch(`${apiUrl}/api/brands/${brandId}`, {
//         method: "DELETE",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//       });

//       if (response.status === 401) {
//         router.push("/login");
//         return;
//       }

//       if (!response.ok) {
//         throw new Error("Failed to delete brand");
//       }

//       router.push("/admin/brands");
//       router.refresh();
//     } catch (err) {
//       alert(err instanceof Error ? err.message : "Failed to delete brand.");
//     }
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleDelete}
//       className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-red-600 hover:text-red-800 rounded-lg bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md"
//       title="Delete brand"
//       aria-label="Delete brand"
//     >
//       <Trash2 className="h-4 w-4" />
//       Delete
//     </button>
//   );
// }