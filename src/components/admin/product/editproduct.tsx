

// "use client";
// import { useState, useEffect, useCallback } from "react";
// import Image from "next/image";
// import { Loader2, Save, X } from "lucide-react";
// import { Category, Product } from "@/app/types";

// interface EditProductProps {
//   initialProduct: Product;
//   categories: Category[];
//   onSubmit: (product: Product & { imageFiles?: File[]; imagesToDelete?: string[] }) => Promise<void>;
//   onClose: () => void;
//   isLoading: boolean;
// }

// export default function EditProduct({ initialProduct, categories, onSubmit, onClose, isLoading }: EditProductProps) {
//   const [formData, setFormData] = useState<Product & { imageFiles?: File[]; imagesToDelete?: string[] }>({
//     ...initialProduct,
//     images: initialProduct.images || [],
//     imageFiles: [],
//     imagesToDelete: [], // Track which server images to delete
//   });
//   const [error, setError] = useState<string | null>(null);
//   const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
//   const [newImagePreviews, setNewImagePreviews] = useState<Array<{ file: File; preview: string }>>([]);

//   useEffect(() => {
//     return () => {
//       // Cleanup blob URLs when component unmounts
//       newImagePreviews.forEach(({ preview }) => {
//         if (preview.startsWith("blob:")) {
//           URL.revokeObjectURL(preview);
//         }
//       });
//     };
//   }, [newImagePreviews]);

//   const handleInputChange = useCallback(
//     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//       const { name, value } = e.target;
//       setFormData((prev) => ({
//         ...prev,
//         [name]: name === "tobaccoContent" || name === "stock" ? Number(value) : value,
//       }));
//       setFieldErrors((prev) => ({ ...prev, [name]: "" }));
//     },
//     [],
//   );

//   const handleImageInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files;
//     if (files) {
//       const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
//       const maxFileSize = 5 * 1024 * 1024; // 5MB
//       const newFiles = Array.from(files);
//       const totalImages = (formData.images?.length || 0) + newImagePreviews.length + newFiles.length;

//       // Validate file types and sizes
//       const invalidFiles = newFiles.filter(
//         (file) => !validImageTypes.includes(file.type) || file.size > maxFileSize
//       );
//       if (invalidFiles.length > 0) {
//         setFieldErrors((prev) => ({
//           ...prev,
//           images: "Only JPEG, PNG, or GIF images up to 5MB are allowed.",
//         }));
//         return;
//       }

//       if (totalImages > 5) {
//         setFieldErrors((prev) => ({ ...prev, images: "Maximum 5 images allowed." }));
//         return;
//       }

//       // Create previews for new files
//       const newPreviews = newFiles.map((file) => ({
//         file,
//         preview: URL.createObjectURL(file),
//       }));

//       setNewImagePreviews((prev) => [...prev, ...newPreviews]);
//       setFormData((prev) => ({
//         ...prev,
//         imageFiles: [...(prev.imageFiles || []), ...newFiles],
//       }));
//       setFieldErrors((prev) => ({ ...prev, images: "" }));
//     }
//   }, [formData.images, newImagePreviews.length]);

//   // Remove existing server image
//   const handleRemoveExistingImage = useCallback((index: number) => {
//   setFormData((prev) => {
//     const imageToRemove = prev.images?.[index];
//     if (!imageToRemove) return prev;

//     const newImages = prev.images?.filter((_, i) => i !== index) || [];
//     const newImagesToDelete = [...(prev.imagesToDelete || [])];
    
//     if (imageToRemove.publicId && !imageToRemove.publicId.startsWith('temp-')) {
//       newImagesToDelete.push(imageToRemove.publicId);
//       console.log(`Added to imagesToDelete: ${imageToRemove.publicId}`);
//     }

//     return {
//       ...prev,
//       images: newImages,
//       imagesToDelete: newImagesToDelete,
//     };
//   });
// }, []);

//   // Remove new image preview
//   const handleRemoveNewImage = useCallback((index: number) => {
//     setNewImagePreviews((prev) => {
//       const previewToRemove = prev[index];
//       if (previewToRemove?.preview.startsWith("blob:")) {
//         URL.revokeObjectURL(previewToRemove.preview);
//       }
//       return prev.filter((_, i) => i !== index);
//     });

//     setFormData((prev) => ({
//       ...prev,
//       imageFiles: prev.imageFiles?.filter((_, i) => i !== index) || [],
//     }));
//   }, []);

//   const handleCheckboxChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }));
//   }, []);

//   const validateForm = useCallback(() => {
//     const errors: { [key: string]: string } = {};
//     if (!formData.name) errors.name = "Product name is required.";
//     if (!formData.description) errors.description = "Description is required.";
//     if (!formData.packType) errors.packType = "Pack type is required.";
//     if (!formData.category) errors.category = "Category is required.";
//     else if (!categories.find((cat) => cat._id === formData.category)) {
//       errors.category = "Selected category is invalid.";
//     }
//     if (formData.tobaccoContent < 0 || formData.tobaccoContent > 100) {
//       errors.tobaccoContent = "Tobacco content must be between 0 and 100.";
//     }
   
//     const totalImages = (formData.images?.length || 0) + newImagePreviews.length;
//     if (totalImages > 5) {
//       errors.images = "Maximum 5 images allowed.";
//     }
//     return errors;
//   }, [formData, categories, newImagePreviews.length]);

//   const handleSubmit = useCallback(
//   async (e: React.FormEvent) => {
//     e.preventDefault();
//     const errors = validateForm();
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors);
//       return;
//     }
//     setError(null);
//     setFieldErrors({});
//     console.log('Submitting form with imagesToDelete:', formData.imagesToDelete); // Log images to delete
//     try {
//       await onSubmit(formData);
//       onClose();
//     } catch (err: unknown) {
//       console.error('Form Submit Error:', err); // Log submission error
//       setError(err instanceof Error ? err.message : "Failed to update product.");
//     }
//   },
//   [formData, onSubmit, onClose, validateForm]
// );

//   const totalImages = (formData.images?.length || 0) + newImagePreviews.length;

//   return (
//     <div className="flex flex-col h-full max-w-5xl mx-auto p-6">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
//         <div>
//           <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//             Edit Product
//           </h2>
//           <p className="text-gray-600 mt-2">Update product information and specifications</p>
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
//             <svg
//               className="h-5 w-5 mr-3 flex-shrink-0"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               aria-hidden="true"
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

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Basic Information */}
//           <div className="space-y-6">
//             <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
//               Basic Information
//             </h3>

//             <div>
//               <label htmlFor="categoryId" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Category *
//               </label>
//               <select
//                 id="categoryId"
//                 name="category"
//                 value={formData.category}
//                 onChange={handleInputChange}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-gray-900"
//                 required
//                 aria-describedby={fieldErrors.category ? "category-error" : undefined}
//               >
//                 <option value="">Select a category</option>
//                 {categories.map((category) => (
//                   <option key={category._id} value={category._id}>
//                     {category.categoryName}
//                   </option>
//                 ))}
//               </select>
//               {fieldErrors.category && (
//                 <p id="category-error" className="text-red-600 text-sm mt-2">
//                   {fieldErrors.category}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Product Name *
//               </label>
//               <input
//                 id="name"
//                 name="name"
//                 type="text"
//                 value={formData.name}
//                 onChange={handleInputChange}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
//                 required
//                 aria-describedby={fieldErrors.name ? "name-error" : undefined}
//               />
//               {fieldErrors.name && (
//                 <p id="name-error" className="text-red-600 text-sm mt-2">
//                   {fieldErrors.name}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Description *
//               </label>
//               <textarea
//                 id="description"
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm resize-none"
//                 rows={4}
//                 required
//                 aria-describedby={fieldErrors.description ? "description-error" : undefined}
//               />
//               {fieldErrors.description && (
//                 <p id="description-error" className="text-red-600 text-sm mt-2">
//                   {fieldErrors.description}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="brand" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Brand
//               </label>
//               <input
//                 id="brand"
//                 name="brand"
//                 type="text"
//                 value={formData.brand}
//                 onChange={handleInputChange}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
//               />
//             </div>
//           </div>

//           {/* Specifications */}
//           <div className="space-y-6">
//             <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
//               Specifications
//             </h3>

//             <div>
//               <label htmlFor="flavorProfile" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Flavor Profile
//               </label>
//               <input
//                 id="flavorProfile"
//                 name="flavorProfile"
//                 type="text"
//                 value={formData.flavorProfile}
//                 onChange={handleInputChange}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label htmlFor="tobaccoContent" className="block text-sm font-semibold text-gray-700 mb-3">
//                   Tobacco Content (%) *
//                 </label>
//                 <input
//                   id="tobaccoContent"
//                   name="tobaccoContent"
//                   type="number"
//                   value={formData.tobaccoContent}
//                   onChange={handleInputChange}
//                   className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
//                   required
//                   min="0"
//                   max="100"
//                   aria-describedby={fieldErrors.tobaccoContent ? "tobaccoContent-error" : undefined}
//                 />
//                 {fieldErrors.tobaccoContent && (
//                   <p id="tobaccoContent-error" className="text-red-600 text-sm mt-2">
//                     {fieldErrors.tobaccoContent}
//                   </p>
//                 )}
//               </div>
//             </div>

//             <div>
//               <label htmlFor="packType" className="block text-sm font-semibold text-gray-700 mb-3">
//                 Pack Type *
//               </label>
//               <input
//                 id="packType"
//                 name="packType"
//                 type="text"
//                 value={formData.packType}
//                 onChange={handleInputChange}
//                 className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
//                 required
//                 aria-describedby={fieldErrors.packType ? "packType-error" : undefined}
//               />
//               {fieldErrors.packType && (
//                 <p id="packType-error" className="text-red-600 text-sm mt-2">
//                   {fieldErrors.packType}
//                 </p>
//               )}
//             </div>

//             <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
//               <div className="flex items-center">
//                 <input
//                   id="isFeatured"
//                   name="isFeatured"
//                   type="checkbox"
//                   checked={formData.isFeatured}
//                   onChange={handleCheckboxChange}
//                   className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
//                   aria-describedby="isFeatured-description"
//                 />
//                 <label htmlFor="isFeatured" className="ml-3 text-sm font-semibold text-gray-700">
//                   Mark as Featured Product
//                 </label>
//               </div>
//               <p id="isFeatured-description" className="text-xs text-gray-600 mt-2 ml-8">
//                 Featured products will be highlighted in the catalog
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Images Section */}
//         <div className="space-y-4">
//           <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">Product Images</h3>
          
//           {/* Existing Images */}
//           {formData.images && formData.images.length > 0 && (
//             <div>
//               <h4 className="text-sm font-semibold text-gray-700 mb-3">Current Images</h4>
//               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
//                 {formData.images.map((image, index) => (
//                   <div key={image._id} className="relative">
//                     <Image
//                       src={image.url}
//                       alt={`Current product image ${index + 1}`}
//                       width={150}
//                       height={96}
//                       className="rounded-lg object-cover"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveExistingImage(index)}
//                       className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-all"
//                       aria-label={`Remove current image ${index + 1}`}
//                     >
//                       <X className="h-4 w-4" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* New Image Previews */}
//           {newImagePreviews.length > 0 && (
//             <div>
//               <h4 className="text-sm font-semibold text-gray-700 mb-3">New Images to Upload</h4>
//               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
//                 {newImagePreviews.map((imagePreview, index) => (
//                   <div key={index} className="relative">
//                     <Image
//                       src={imagePreview.preview}
//                       alt={`New image preview ${index + 1}`}
//                       width={150}
//                       height={96}
//                       className="rounded-lg object-cover"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => handleRemoveNewImage(index)}
//                       className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-all"
//                       aria-label={`Remove new image ${index + 1}`}
//                     >
//                       <X className="h-4 w-4" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* File Input */}
//           <div>
//             <label htmlFor="images" className="block text-sm font-semibold text-gray-700 mb-3">
//               Add More Images (Max 5 total, JPEG/PNG/GIF, 5MB each)
//             </label>
//             <input
//               id="images"
//               name="images"
//               type="file"
//               accept="image/jpeg,image/png,image/gif"
//               multiple
//               onChange={handleImageInputChange}
//               className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
//               aria-describedby={fieldErrors.images ? "images-error" : "images-description"}
//               disabled={totalImages >= 5}
//             />
//             <p id="images-description" className="text-sm text-gray-500 mt-2">
//               {totalImages >= 5 
//                 ? "Maximum number of images reached (5/5)" 
//                 : `Add up to ${5 - totalImages} more images (JPEG, PNG, or GIF, max 5MB each). Current: ${totalImages}/5`
//               }
//             </p>
//             {fieldErrors.images && (
//               <p id="images-error" className="text-red-600 text-sm mt-2">
//                 {fieldErrors.images}
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
//           <button
//             type="button"
//             onClick={onClose}
//             className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm"
//             disabled={isLoading}
//             aria-label="Cancel editing product"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
//             disabled={isLoading}
//             aria-label="Update product"
//           >
//             {isLoading ? (
//               <>
//                 <Loader2 className="h-5 w-5 animate-spin" />
//                 Updating...
//               </>
//             ) : (
//               <>
//                 <Save className="h-5 w-5" />
//                 Update Product
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }


"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Loader2, Save, X } from "lucide-react";
import { Category, Product } from "@/app/types";

interface EditProductProps {
  initialProduct: Product;
  categories: Category[];
  onSubmit: (product: Product & { imageFiles?: File[]; imagesToDelete?: string[] }) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function EditProduct({ initialProduct, categories, onSubmit, onClose, isLoading }: EditProductProps) {
  const [formData, setFormData] = useState<Product & { imageFiles?: File[]; imagesToDelete?: string[] }>({
    ...initialProduct,
    images: initialProduct.images || [],
    imageFiles: [],
    imagesToDelete: [], // Track which server images to delete (for debugging)
  });
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [newImagePreviews, setNewImagePreviews] = useState<Array<{ file: File; preview: string }>>([]);

  useEffect(() => {
    return () => {
      // Cleanup blob URLs when component unmounts
      newImagePreviews.forEach(({ preview }) => {
        if (preview.startsWith("blob:")) {
          URL.revokeObjectURL(preview);
        }
      });
    };
  }, [newImagePreviews]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: name === "tobaccoContent" || name === "stock" ? Number(value) : value,
      }));
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    },
    [],
  );

  const handleImageInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
      const maxFileSize = 5 * 1024 * 1024; // 5MB
      const newFiles = Array.from(files);
      const totalImages = (formData.images?.length || 0) + newImagePreviews.length + newFiles.length;

      // Validate file types and sizes
      const invalidFiles = newFiles.filter(
        (file) => !validImageTypes.includes(file.type) || file.size > maxFileSize
      );
      if (invalidFiles.length > 0) {
        setFieldErrors((prev) => ({
          ...prev,
          images: "Only JPEG, PNG, or GIF images up to 5MB are allowed.",
        }));
        return;
      }

      if (totalImages > 5) {
        setFieldErrors((prev) => ({ ...prev, images: "Maximum 5 images allowed." }));
        return;
      }

      // Create previews for new files
      const newPreviews = newFiles.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

      setNewImagePreviews((prev) => [...prev, ...newPreviews]);
      setFormData((prev) => ({
        ...prev,
        imageFiles: [...(prev.imageFiles || []), ...newFiles],
        images: [
          ...(prev.images || []),
          ...newFiles.map((file) => ({
            publicId: `temp-${Date.now()}-${file.name}`,
            url: URL.createObjectURL(file),
            _id: `temp-${Date.now()}-${file.name}`,
          })),
        ],
      }));
      setFieldErrors((prev) => ({ ...prev, images: "" }));
      console.log("Updated images after adding new files:", [
        ...(formData.images || []),
        ...newFiles.map((file) => ({
          publicId: `temp-${Date.now()}-${file.name}`,
          url: URL.createObjectURL(file),
          _id: `temp-${Date.now()}-${file.name}`,
        })),
      ]); // Debug log
    }
  }, [formData.images, newImagePreviews.length]);

  // Remove existing server image
  const handleRemoveExistingImage = useCallback((index: number) => {
    setFormData((prev) => {
      const imageToRemove = prev.images?.[index];
      if (!imageToRemove) return prev;

      const newImages = prev.images?.filter((_, i) => i !== index) || [];
      const newImagesToDelete = [...(prev.imagesToDelete || [])];

      if (imageToRemove.publicId && !imageToRemove.publicId.startsWith("temp-")) {
        newImagesToDelete.push(imageToRemove.publicId);
        console.log(`Removed image with publicId: ${imageToRemove.publicId}`); // Debug log
      }

      console.log("Remaining images:", newImages.map((img) => img.publicId)); // Debug log
      console.log("Images marked for deletion (for reference):", newImagesToDelete); // Debug log

      return {
        ...prev,
        images: newImages,
        imagesToDelete: newImagesToDelete,
      };
    });
  }, []);

  // Remove new image preview
  const handleRemoveNewImage = useCallback((index: number) => {
    setNewImagePreviews((prev) => {
      const previewToRemove = prev[index];
      if (previewToRemove?.preview.startsWith("blob:")) {
        URL.revokeObjectURL(previewToRemove.preview);
      }
      return prev.filter((_, i) => i !== index);
    });

    setFormData((prev) => {
      const newImages = prev.images?.filter((img) => !img.publicId.startsWith("temp-")) || [];
      const newImageFiles = prev.imageFiles?.filter((_, i) => i !== index) || [];
      console.log("Remaining images after removing new image:", newImages.map((img) => img.publicId)); // Debug log
      return {
        ...prev,
        imageFiles: newImageFiles,
        images: newImages,
      };
    });
  }, []);

  const handleCheckboxChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }));
  }, []);

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {};
    if (!formData.name) errors.name = "Product name is required.";
    if (!formData.description) errors.description = "Description is required.";
    if (!formData.packType) errors.packType = "Pack type is required.";
    if (!formData.category) errors.category = "Category is required.";
    else if (!categories.find((cat) => cat._id === formData.category)) {
      errors.category = "Selected category is invalid.";
    }
    if (formData.tobaccoContent < 0 || formData.tobaccoContent > 100) {
      errors.tobaccoContent = "Tobacco content must be between 0 and 100.";
    }
    const totalImages = (formData.images?.length || 0) + newImagePreviews.length;
    if (totalImages > 5) {
      errors.images = "Maximum 5 images allowed.";
    }
    return errors;
  }, [formData, categories, newImagePreviews.length]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }
      setError(null);
      setFieldErrors({});
      console.log("Submitting form with images:", formData.images?.map((img) => img.publicId)); // Debug log
      console.log("Submitting form with imageFiles:", formData.imageFiles?.map((file) => file.name)); // Debug log
      try {
        await onSubmit(formData);
        onClose();
      } catch (err: unknown) {
        console.error("Form Submit Error:", err);
        setError(err instanceof Error ? err.message : "Failed to update product.");
      }
    },
    [formData, onSubmit, onClose, validateForm]
  );

  const totalImages = (formData.images?.length || 0) + newImagePreviews.length;

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Edit Product
          </h2>
          <p className="text-gray-600 mt-2">Update product information and specifications</p>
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
            <svg
              className="h-5 w-5 mr-3 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
              Basic Information
            </h3>

            <div>
              <label htmlFor="categoryId" className="block text-sm font-semibold text-gray-700 mb-3">
                Category *
              </label>
              <select
                id="categoryId"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-gray-900"
                required
                aria-describedby={fieldErrors.category ? "category-error" : undefined}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
              {fieldErrors.category && (
                <p id="category-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.category}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-3">
                Product Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                required
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
              />
              {fieldErrors.name && (
                <p id="name-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-3">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm resize-none"
                rows={4}
                required
                aria-describedby={fieldErrors.description ? "description-error" : undefined}
              />
              {fieldErrors.description && (
                <p id="description-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.description}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="brand" className="block text-sm font-semibold text-gray-700 mb-3">
                Brand
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                value={formData.brand}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
              />
            </div>
          </div>

          {/* Specifications */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">
              Specifications
            </h3>

            <div>
              <label htmlFor="flavorProfile" className="block text-sm font-semibold text-gray-700 mb-3">
                Flavor Profile
              </label>
              <input
                id="flavorProfile"
                name="flavorProfile"
                type="text"
                value={formData.flavorProfile}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="tobaccoContent" className="block text-sm font-semibold text-gray-700 mb-3">
                  Tobacco Content (%) *
                </label>
                <input
                  id="tobaccoContent"
                  name="tobaccoContent"
                  type="number"
                  value={formData.tobaccoContent}
                  onChange={handleInputChange}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                  required
                  min="0"
                  max="100"
                  aria-describedby={fieldErrors.tobaccoContent ? "tobaccoContent-error" : undefined}
                />
                {fieldErrors.tobaccoContent && (
                  <p id="tobaccoContent-error" className="text-red-600 text-sm mt-2">
                    {fieldErrors.tobaccoContent}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="packType" className="block text-sm font-semibold text-gray-700 mb-3">
                Pack Type *
              </label>
              <input
                id="packType"
                name="packType"
                type="text"
                value={formData.packType}
                onChange={handleInputChange}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                required
                aria-describedby={fieldErrors.packType ? "packType-error" : undefined}
              />
              {fieldErrors.packType && (
                <p id="packType-error" className="text-red-600 text-sm mt-2">
                  {fieldErrors.packType}
                </p>
              )}
            </div>

            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center">
                <input
                  id="isFeatured"
                  name="isFeatured"
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={handleCheckboxChange}
                  className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  aria-describedby="isFeatured-description"
                />
                <label htmlFor="isFeatured" className="ml-3 text-sm font-semibold text-gray-700">
                  Mark as Featured Product
                </label>
              </div>
              <p id="isFeatured-description" className="text-xs text-gray-600 mt-2 ml-8">
                Featured products will be highlighted in the catalog
              </p>
            </div>
          </div>
        </div>

        {/* Images Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">Product Images</h3>
          
          {/* Existing Images */}
          {formData.images && formData.images.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Current Images</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
                {formData.images.map((image, index) => (
                  <div key={image._id} className="relative">
                    <Image
                      src={image.url}
                      alt={`Current product image ${index + 1}`}
                      width={150}
                      height={96}
                      className="rounded-lg object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveExistingImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-all"
                      aria-label={`Remove current image ${index + 1}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New Image Previews */}
          {newImagePreviews.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">New Images to Upload</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-6">
                {newImagePreviews.map((imagePreview, index) => (
                  <div key={index} className="relative">
                    <Image
                      src={imagePreview.preview}
                      alt={`New image preview ${index + 1}`}
                      width={150}
                      height={96}
                      className="rounded-lg object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveNewImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-all"
                      aria-label={`Remove new image ${index + 1}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* File Input */}
          <div>
            <label htmlFor="images" className="block text-sm font-semibold text-gray-700 mb-3">
              Add More Images (Max 5 total, JPEG/PNG/GIF, 5MB each)
            </label>
            <input
              id="images"
              name="images"
              type="file"
              accept="image/jpeg,image/png,image/gif"
              multiple
              onChange={handleImageInputChange}
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
              aria-describedby={fieldErrors.images ? "images-error" : "images-description"}
              disabled={totalImages >= 5}
            />
            <p id="images-description" className="text-sm text-gray-500 mt-2">
              {totalImages >= 5 
                ? "Maximum number of images reached (5/5)" 
                : `Add up to ${5 - totalImages} more images (JPEG, PNG, or GIF, max 5MB each). Current: ${totalImages}/5`
              }
            </p>
            {fieldErrors.images && (
              <p id="images-error" className="text-red-600 text-sm mt-2">
                {fieldErrors.images}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm"
            disabled={isLoading}
            aria-label="Cancel editing product"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
            disabled={isLoading}
            aria-label="Update product"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Update Product
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}