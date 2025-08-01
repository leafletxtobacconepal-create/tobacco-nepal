// "use client"

// import { useState, useCallback, useEffect } from "react"
// import type React from "react"
// import { Loader2, Plus, X } from "lucide-react"
// import { Brand } from "../../../types"


// interface BrandFormProps {
//   isOpen: boolean
//   initialBrand?: Brand
//   onSubmit: (formData: FormData) => Promise<void>
//   onClose: () => void
//   isLoading: boolean
// }

// export default function BrandForm({ isOpen, initialBrand, onSubmit, onClose, isLoading }: BrandFormProps) {
//   const [imageFile, setImageFile] = useState<File | null>(null)
//   const [title, setTitle] = useState(initialBrand?.title || "")
//   const [error, setError] = useState<string | null>(null)
//   const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({})

//   useEffect(() => {
//     if (isOpen) {
//       setImageFile(null)
//       setTitle(initialBrand?.title || "")
//       setError(null)
//       setFieldErrors({})
//     }
//   }, [isOpen, initialBrand])

//   const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setImageFile(e.target.files[0])
//       setFieldErrors((prev) => ({ ...prev, image: "" }))
//     }
//   }, [])

//   const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
//     setTitle(e.target.value)
//     setFieldErrors((prev) => ({ ...prev, title: "" }))
//   }, [])

//   const validateForm = useCallback(() => {
//     const errors: { [key: string]: string } = {}
//     if (!initialBrand && !imageFile) {
//       errors.image = "Image file is required for new brands."
//     }
//     if (!title.trim()) {
//       errors.title = "Title is required."
//     }
//     return errors
//   }, [imageFile, title, initialBrand])

//   const handleSubmit = useCallback(
//     async (e: React.FormEvent) => {
//       e.preventDefault()
//       const errors = validateForm()
//       if (Object.keys(errors).length > 0) {
//         setFieldErrors(errors)
//         return
//       }
//       setError(null)
//       const formData = new FormData()
//       if (imageFile) {
//         formData.append("brandImage", imageFile)
//       }
//       formData.append("title", title)

//       try {
//         await onSubmit(formData)
//       } catch (err: unknown) {
//         const errorMessage = err instanceof Error ? err.message : "Failed to save brand."
//         console.error("Form submission error:", err)
//         setError(errorMessage)
//       }
//     },
//     [imageFile, title, onSubmit, validateForm],
//   )

//   if (!isOpen) return null

//   return (
//     <div className="flex flex-col h-full">
//       <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
//         <div>
//           <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//             {initialBrand ? "Edit Brand" : "Add New Brand"}
//           </h2>
//           <p className="text-gray-600 mt-2">
//             {initialBrand ? "Update brand details" : "Add a new brand to the system"}
//           </p>
//         </div>
//         <button
//           onClick={onClose}
//           className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
//           aria-label="Close form"
//         >
//           <X className="h-6 w-6" />
//         </button>
//       </div>
//       <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center">
//             <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//             <span className="font-medium">{error}</span>
//           </div>
//         )}
//         <div className="grid grid-cols-1 gap-6">
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Image
//               </label>
//               <input
//                 id="image"
//                 name="brandImage"
//                 type="file"
//                 accept="image/*"
//                 onChange={handleFileChange}
//                 className="w-full p-4  rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                 required={!initialBrand}
//               />
//               {fieldErrors.image && <p className="text-red-600 text-sm mt-2">{fieldErrors.image}</p>}
//               {initialBrand && (
//                 <p className="text-sm text-gray-500 mt-2">
//                   Current image:{" "}
//                   <a
//                     href={initialBrand.brandImage.secure_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:underline"
//                   >
//                     View Image
//                   </a>
//                 </p>
//               )}
//             </div>
//             <div>
//               <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Title *
//               </label>
//               <input
//                 id="title"
//                 name="title"
//                 type="text"
//                 value={title}
//                 onChange={handleTitleChange}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
//                 placeholder="Enter brand title"
//                 required
//               />
//               {fieldErrors.title && <p className="text-red-600 text-sm mt-2">{fieldErrors.title}</p>}
//             </div>
//           </div>
//         </div>
//         <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
//           <button
//             type="button"
//             onClick={onClose}
//             className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm"
//             disabled={isLoading}
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <>
//                 <Loader2 className="h-5 w-5 animate-spin" />
//                 {initialBrand ? "Updating..." : "Adding..."}
//               </>
//             ) : (
//               <>
//                 <Plus className="h-5 w-5" />
//                 {initialBrand ? "Update Brand" : "Add Brand"}
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   )
// }



// "use client";

// import { useState, FormEvent } from "react";
// import { Loader2, Plus, X } from "lucide-react";
// import { Brand } from "../../../types";
// import { useRouter } from "next/navigation";

// interface BrandFormProps {
//   isOpen: boolean;
//   initialBrand?: Brand;
//   onCloseUrl: string;
// }

// export default function BrandForm({ isOpen, initialBrand, onCloseUrl }: BrandFormProps) {
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [title, setTitle] = useState(initialBrand?.title || "");
//   const [error, setError] = useState<string | null>(null);
//   const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
//   const [isLoading, setIsLoading] = useState(false);
//   const router = useRouter();

//   if (!isOpen) return null;

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     const errors: { [key: string]: string } = {};
//     if (!initialBrand && !imageFile) {
//       errors.image = "Image file is required for new brands.";
//     }
//     if (!title.trim()) {
//       errors.title = "Title is required.";
//     }
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors);
//       return;
//     }

//     setIsLoading(true);
//     setError(null);
//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//       if (!apiUrl) {
//         throw new Error("API URL is not defined");
//       }

//       const isEditing = !!initialBrand;
//       const url = isEditing ? `${apiUrl}/api/brands/${initialBrand?._id}` : `${apiUrl}/api/brands`;
//       const method = isEditing ? "PUT" : "POST";

//       const formData = new FormData();
//       if (imageFile) {
//         formData.append("brandImage", imageFile);
//       }
//       formData.append("title", title);

//       const response = await fetch(url, {
//         method,
//         body: formData,
//         credentials: "include",
//       });

//       if (response.status === 401) {
//         router.push("/login");
//         return;
//       }

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}));
//         throw new Error(errorData.msg || `Failed to ${isEditing ? "update" : "create"} brand.`);
//       }

//       router.push("/admin/brands");
//       router.refresh();
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Failed to save brand.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col h-full">
//       <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
//         <div>
//           <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//             {initialBrand ? "Edit Brand" : "Add New Brand"}
//           </h2>
//           <p className="text-gray-600 mt-2">
//             {initialBrand ? "Update brand details" : "Add a new brand to the system"}
//           </p>
//         </div>
//         <a
//           href={onCloseUrl}
//           className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
//           aria-label="Close form"
//         >
//           <X className="h-6 w-6" />
//         </a>
//       </div>
//       <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center">
//             <svg
//               className="h-5 w-5 mr-3 flex-shrink-0"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//             <span className="font-medium">{error}</span>
//           </div>
//         )}
//         <div className="grid grid-cols-1 gap-6">
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Image
//               </label>
//               <input
//                 id="image"
//                 name="brandImage"
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => e.target.files && setImageFile(e.target.files[0])}
//                 className="w-full p-4 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                 required={!initialBrand}
//               />
//               {fieldErrors.image && <p className="text-red-600 text-sm mt-2">{fieldErrors.image}</p>}
//               {initialBrand && (
//                 <p className="text-sm text-gray-500 mt-2">
//                   Current image:{" "}
//                   <a
//                     href={initialBrand.brandImage.secure_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:underline"
//                   >
//                     View Image
//                   </a>
//                 </p>
//               )}
//             </div>
//             <div>
//               <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Title *
//               </label>
//               <input
//                 id="title"
//                 name="title"
//                 type="text"
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
//                 placeholder="Enter brand title"
//                 required
//               />
//               {fieldErrors.title && <p className="text-red-600 text-sm mt-2">{fieldErrors.title}</p>}
//             </div>
//           </div>
//         </div>
//         <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
//           <a
//             href={onCloseUrl}
//             className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm"
//           >
//             Cancel
//           </a>
//           <button
//             type="submit"
//             className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <>
//                 <Loader2 className="h-5 w-5 animate-spin" />
//                 {initialBrand ? "Updating..." : "Adding..."}
//               </>
//             ) : (
//               <>
//                 <Plus className="h-5 w-5" />
//                 {initialBrand ? "Update Brand" : "Add Brand"}
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// "use client";

// import { useState, FormEvent } from "react";
// import { Loader2, Plus, X } from "lucide-react";
// import { Brand } from "../../../types";
// import { useRouter } from "next/navigation";

// interface BrandFormProps {
//   isOpen: boolean;
//   initialBrand?: Brand;
//   onCloseUrl: string;
// }

// export default function BrandForm({ isOpen, initialBrand, onCloseUrl }: BrandFormProps) {
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [title, setTitle] = useState(initialBrand?.title || ""); // Pre-populate title if editing
//   const [error, setError] = useState<string | null>(null);
//   const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
//   const [isLoading, setIsLoading] = useState(false);
//   const router = useRouter();

//   if (!isOpen) return null;

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     const errors: { [key: string]: string } = {};
//     if (!initialBrand && !imageFile) {
//       errors.image = "Image file is required for new brands.";
//     }
//     if (!title.trim()) {
//       errors.title = "Title is required.";
//     }
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors);
//       return;
//     }

//     setIsLoading(true);
//     setError(null);
//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//       if (!apiUrl) {
//         throw new Error("API URL is not defined");
//       }

//       const isEditing = !!initialBrand;
//       const url = isEditing ? `${apiUrl}/api/brands/${initialBrand?._id}` : `${apiUrl}/api/brands`;
//       const method = isEditing ? "PUT" : "POST";

//       const formData = new FormData();
//       if (imageFile) {
//         formData.append("brandImage", imageFile);
//       }
//       formData.append("title", title);

//       const response = await fetch(url, {
//         method,
//         body: formData,
//         credentials: "include",
//       });

//       if (response.status === 401) {
//         router.push("/login");
//         return;
//       }

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}));
//         throw new Error(errorData.msg || `Failed to ${isEditing ? "update" : "create"} brand.`);
//       }

//       router.push("/admin/brands");
//       router.refresh();
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Failed to save brand.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col h-full">
//       <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
//         <div>
//           <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//             {initialBrand ? "Edit Brand" : "Add New Brand"}
//           </h2>
//           <p className="text-gray-600 mt-2">
//             {initialBrand ? "Update brand details" : "Add a new brand to the system"}
//           </p>
//         </div>
//         <a
//           href={onCloseUrl}
//           className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
//           aria-label="Close form"
//         >
//           <X className="h-6 w-6" />
//         </a>
//       </div>
//       <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
//         {error && (
//           <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center">
//             <svg
//               className="h-5 w-5 mr-3 flex-shrink-0"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//             <span className="font-medium">{error}</span>
//           </div>
//         )}
//         <div className="grid grid-cols-1 gap-6">
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Image
//               </label>
//               <input
//                 id="image"
//                 name="brandImage"
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => e.target.files && setImageFile(e.target.files[0])}
//                 className="w-full p-4 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                 required={!initialBrand} // Required only for new brands
//                 disabled={isLoading}
//               />
//               {fieldErrors.image && <p className="text-red-600 text-sm mt-2">{fieldErrors.image}</p>}
//               {initialBrand && (
//                 <p className="text-sm text-gray-500 mt-2">
//                   Current image:{" "}
//                   <a
//                     href={initialBrand.brandImage.secure_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:underline"
//                   >
//                     View Image
//                   </a>
//                 </p>
//               )}
//             </div>
//             <div>
//               <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Title *
//               </label>
//               <input
//                 id="title"
//                 name="title"
//                 type="text"
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
//                 placeholder="Enter brand title"
//                 required
//                 disabled={isLoading}
//               />
//               {fieldErrors.title && <p className="text-red-600 text-sm mt-2">{fieldErrors.title}</p>}
//             </div>
//           </div>
//         </div>
//         <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
//           <a
//             href={onCloseUrl}
//             className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold"
//           >
//             Cancel
//           </a>
//           <button
//             type="submit"
//             className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <>
//                 <Loader2 className="h-5 w-5 animate-spin" />
//                 {initialBrand ? "Updating..." : "Adding..."}
//               </>
//             ) : (
//               <>
//                 <Plus className="h-5 w-5" />
//                 {initialBrand ? "Update Brand" : "Add Brand"}
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// "use client";

// import { useState, FormEvent } from "react";
// import { Loader2, Plus, X } from "lucide-react";
// import { Brand } from "../../../types";
// import { useRouter } from "next/navigation";

// interface BrandFormProps {
//   isOpen: boolean;
//   initialBrand?: Brand;
//   onCloseUrl: string;
// }

// export default function BrandForm({ isOpen, initialBrand, onCloseUrl }: BrandFormProps) {
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [title, setTitle] = useState(initialBrand?.title || "");
//   const [error, setError] = useState<string | null>(null);
//   const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
//   const [isLoading, setIsLoading] = useState(false);
//   const router = useRouter();

//   if (!isOpen) return null;

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     const errors: { [key: string]: string } = {};
//     if (!title.trim()) {
//       errors.title = "Title is required.";
//     }
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors);
//       return;
//     }

//     setIsLoading(true);
//     setError(null);
//     try {
//       const apiUrl = process.env.NEXT_PUBLIC_API_URL;
//       if (!apiUrl) {
//         throw new Error("API URL is not defined");
//       }

//       const isEditing = !!initialBrand;
//       const url = isEditing ? `${apiUrl}/api/brands/${initialBrand?._id}` : `${apiUrl}/api/brands`;
//       const method = isEditing ? "PUT" : "POST";

//       const formData = new FormData();
//       if (imageFile) {
//         formData.append("brandImage", imageFile);
//       }
//       formData.append("title", title);

//       const response = await fetch(url, {
//         method,
//         body: formData,
//         credentials: "include",
//       });

//       if (response.status === 401) {
//         router.push("/login");
//         return;
//       }

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}));
//         throw new Error(errorData.msg || `Failed to ${isEditing ? "update" : "create"} brand.`);
//       }

//       router.push("/admin/brands");
//       router.refresh();
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Failed to save brand.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col h-full">
//       <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
//         <div>
//           <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//             {initialBrand ? "Edit Brand" : "Add New Brand"}
//           </h2>
//           <p className="text-gray-600 mt-2">
//             {initialBrand ? "Update brand details" : "Add a new brand to the system"}
//           </p>
//         </div>
//         <a
//           href={onCloseUrl}
//           className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
//           aria-label="Close form"
//         >
//           <X className="h-6 w-6" />
//         </a>
//       </div>
//       <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
//         {error && (
//           <div className="bg-red-50 border border-red- Nal text-red-700 p-4 rounded-xl flex items-center">
//             <svg
//               className="h-5 w-5 mr-3 flex-shrink-0"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//             <span className="font-medium">{error}</span>
//           </div>
//         )}
//         <div className="grid grid-cols-1 gap-6">
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Image {initialBrand ? "(Optional)" : ""}
//               </label>
//               <input
//                 id="image"
//                 name="brandImage"
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) => e.target.files && setImageFile(e.target.files[0])}
//                 className="w-full p-4 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                 disabled={isLoading}
//               />
//               {fieldErrors.image && <p className="text-red-600 text-sm mt-2">{fieldErrors.image}</p>}
//               {initialBrand && (
//                 <p className="text-sm text-gray-500 mt-2">
//                   Current image:{" "}
//                   <a
//                     href={initialBrand.brandImage.secure_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:underline"
//                   >
//                     View Image
//                   </a>
//                 </p>
//               )}
//             </div>
//             <div>
//               <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand Title *
//               </label>
//               <input
//                 id="title"
//                 name="title"
//                 type="text"
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
//                 placeholder="Enter brand title"
//                 required
//                 disabled={isLoading}
//               />
//               {fieldErrors.title && <p className="text-red-600 text-sm mt-2">{fieldErrors.title}</p>}
//             </div>
//           </div>
//         </div>
//         <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
//           <a
//             href={onCloseUrl}
//             className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold"
//           >
//             Cancel
//           </a>
//           <button
//             type="submit"
//             className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <>
//                 <Loader2 className="h-5 w-5 animate-spin" />
//                 {initialBrand ? "Updating..." : "Adding..."}
//               </>
//             ) : (
//               <>
//                 <Plus className="h-5 w-5" />
//                 {initialBrand ? "Update Brand" : "Add Brand"}
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }


"use client"

import { useState, useCallback, useEffect } from "react"
import type React from "react"
import { Loader2, Plus, X } from "lucide-react"
import Image from "next/image"
import { Brand } from "../../../../types"

interface BrandFormProps {
  isOpen: boolean
  initialBrand?: Brand
  onSubmit: (formData: FormData) => Promise<void>
  onClose: () => void
  isLoading: boolean
}

export default function BrandForm({ isOpen, initialBrand, onSubmit, onClose, isLoading }: BrandFormProps) {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [title, setTitle] = useState(initialBrand?.title || "")
  const [description, setDescription] = useState(initialBrand?.description || "") // Added description state
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialBrand?.brandImage.secure_url || null)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    if (isOpen) {
      setImageFile(null)
      setTitle(initialBrand?.title || "")
      setDescription(initialBrand?.description || "") // Reset description when form opens
      setPreviewUrl(initialBrand?.brandImage.secure_url || null)
      setError(null)
      setFieldErrors({})
    }
  }, [isOpen, initialBrand])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImageFile(file)
      setPreviewUrl(URL.createObjectURL(file))
      setFieldErrors((prev) => ({ ...prev, image: "" }))
    }
  }, [])

  const handleTitleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
    setFieldErrors((prev) => ({ ...prev, title: "" }))
  }, [])

  const handleDescriptionChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value)
    setFieldErrors((prev) => ({ ...prev, description: "" }))
  }, []) // Added description change handler

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {}
    if (!initialBrand && !imageFile) {
      errors.image = "Image file is required for new brands."
    }
    if (!title.trim()) {
      errors.title = "Title is required."
    }
    if (!description.trim()) {
      errors.description = "Description is required."
    }
    return errors
  }, [imageFile, title, description, initialBrand])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      const errors = validateForm()
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors)
        return
      }
      setError(null)
      const formData = new FormData()
      if (imageFile) {
        formData.append("brandImage", imageFile)
      }
      formData.append("title", title)
      formData.append("description", description) // Add description to form data

      try {
        await onSubmit(formData)
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : "Failed to save brand."
        console.error("Form submission error:", err)
        setError(errorMessage)
      }
    },
    [imageFile, title, description, onSubmit, validateForm],
  )

  if (!isOpen) return null

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            {initialBrand ? "Edit Brand" : "Add New Brand"}
          </h2>
          <p className="text-gray-600 mt-2">
            {initialBrand ? "Update brand details" : "Add a new brand to the system"}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-all duration-200"
          aria-label="Close form"
        >
          <X className="h-6 w-6" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center">
            <svg className="h-5 w-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-3">
                Brand Image
              </label>
              <input
                id="image"
                name="brandImage"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full p-4 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                required={!initialBrand}
              />
              {fieldErrors.image && <p className="text-red-600 text-sm mt-2">{fieldErrors.image}</p>}
              {previewUrl && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Current Image:</p>
                  <div className="relative w-full bg-white rounded-xl overflow-hidden">
                    <div className="relative w-full h-64">
                      <Image
                        src={previewUrl}
                        alt="Brand preview"
                        fill
                        style={{ objectFit: "contain" }}
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div>
              <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-3">
                Brand Title *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={title}
                onChange={handleTitleChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
                placeholder="Enter brand title"
                required
              />
              {fieldErrors.title && <p className="text-red-600 text-sm mt-2">{fieldErrors.title}</p>}
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-3">
                Brand Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={description}
                onChange={handleDescriptionChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg resize-y"
                placeholder="Enter brand description"
                rows={4}
                required
              />
              {fieldErrors.description && <p className="text-red-600 text-sm mt-2">{fieldErrors.description}</p>}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {initialBrand ? "Updating..." : "Adding..."}
              </>
            ) : (
              <>
                <Plus className="h-5 w-5" />
                {initialBrand ? "Update Brand" : "Add Brand"}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}