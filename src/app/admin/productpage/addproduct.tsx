// "use client";
// import { useState, useEffect } from "react";
// import { Loader2 } from "lucide-react";
// import { Product, Category } from "./types";

// interface AddProductProps {
//   categories: Category[];
//   onSubmit: (product: Product) => Promise<void>;
//   onClose: () => void;
//   isLoading: boolean;
// }

// export default function AddProduct({ categories, onSubmit, onClose, isLoading }: AddProductProps) {
//   const [formData, setFormData] = useState<Product>({
//     _id: "",
//     name: "",
//     description: "",
//     flavorProfile: "",
//     tobaccoContent: 0,
//     packType: "",
//     stock: 0,
//     isFeatured: false,
//     category: "",
//     brand: "",
//     images: [],
//   });
//   const [error, setError] = useState<string | null>(null);
//   const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
//   const [imageInput, setImageInput] = useState<string>("");

//   // Debug categories prop
//   useEffect(() => {
//     console.log("Categories received:", categories);
//     if (categories.length === 0) {
//       setError("No categories available. Please add categories first.");
//     } else {
//       console.log("Category 'Plain Pan Masala' exists:", 
//         categories.find(cat => cat.categoryName === "Plain Pan Masala"));
//     }
//   }, [categories]);

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: name === "tobaccoContent" || name === "stock" ? Number(value) : value,
//     }));
//     setFieldErrors((prev) => ({ ...prev, [name]: "" }));
//     if (name === "category") {
//       console.log("Selected category ID:", value);
//     }
//   };

//   const handleImageInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const value = e.target.value;
//     setImageInput(value);
//     const urls = value
//       .split(/[\n,]+/)
//       .map((url) => url.trim())
//       .filter((url) => url && /^https?:\/\/[^\s/$.?#].[^\s]*$/.test(url));
//     setFormData((prev) => ({ ...prev, images: urls }));
//     setFieldErrors((prev) => ({ ...prev, images: "" }));
//   };

//   const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }));
//   };

//   const validateForm = () => {
//     const errors: { [key: string]: string } = {};
//     if (!formData.name) errors.name = "Product name is required.";
//     if (!formData.description) errors.description = "Description is required.";
//     if (!formData.packType) errors.packType = "Pack type is required.";
//     if (!formData.category) {
//       errors.category= "Category is required.";
//     } else if (!categories.find((cat) => cat._id === formData.category)) {
//       errors.categoryId = "Selected category is invalid.";
//     }
//     if (formData.tobaccoContent < 0 || formData.tobaccoContent > 100) {
//       errors.tobaccoContent = "Tobacco content must be between 0 and 100.";
//     }
//     if (formData.stock < 0) errors.stock = "Stock cannot be negative.";
//     return errors;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const errors = validateForm();
//     if (Object.keys(errors).length > 0) {
//       setFieldErrors(errors);
//       console.log("Validation errors:", errors);
//       return;
//     }
//     setError(null);
//     console.log("Submitting formData:", formData);
//     try {
//       await onSubmit(formData);
//       setFormData({
//         _id: "",
//         name: "",
//         description: "",
//         flavorProfile: "",
//         tobaccoContent: 0,
//         packType: "",
//         stock: 0,
//         isFeatured: false,
//         category: "",
//         brand: "",
//         images: [],
//       });
//       setImageInput("");
//       onClose();
//     } catch (err: unknown) {
//       const errorMessage = err instanceof Error ? err.message : "Failed to save product.";
//       setError(errorMessage);
//       console.error("Submission error:", errorMessage);
//     }
//   };

//   return (
//     <div className="flex flex-col flex-grow">
//       <h2 id="form-title" className="text-3xl font-extrabold text-gray-900 mb-6 border-b-2 border-blue-200 pb-4">
//         Add New Product
//       </h2>
//       <form onSubmit={handleSubmit} className="space-y-6 flex-grow">
//         {error && (
//           <div className="bg-red-50 text-red-700 p-4 rounded-xl flex items-center border border-red-200">
//             <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//             {error}
//           </div>
//         )}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
//             <select
//               id="categoryId"
//               name="category"
//               value={formData.category}
//               onChange={handleInputChange}
//               className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
//               required
//               aria-invalid={fieldErrors.categoryId ? "true" : "false"}
//             >
//               <option value="">Select a category</option>
//               {categories.length === 0 ? (
//                 <option value="" disabled>No categories available</option>
//               ) : (
//                 categories.map((category) => (
//                   <option key={category._id} value={category._id}>
//                     {category.categoryName}
//                   </option>
//                 ))
//               )}
//             </select>
//             {fieldErrors.categoryId && <p className="text-red-600 text-xs mt-1">{fieldErrors.categoryId}</p>}
//           </div>
//           <div>
//             <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
//             <input
//               id="name"
//               name="name"
//               type="text"
//               value={formData.name}
//               onChange={handleInputChange}
//               className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
//               required
//               aria-invalid={fieldErrors.name ? "true" : "false"}
//             />
//             {fieldErrors.name && <p className="text-red-600 text-xs mt-1">{fieldErrors.name}</p>}
//           </div>
//           <div className="col-span-2">
//             <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
//             <textarea
//               id="description"
//               name="description"
//               value={formData.description}
//               onChange={handleInputChange}
//               className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
//               rows={4}
//               required
//               aria-invalid={fieldErrors.description ? "true" : "false"}
//             />
//             {fieldErrors.description && <p className="text-red-600 text-xs mt-1">{fieldErrors.description}</p>}
//           </div>
//           <div>
//             <label htmlFor="flavorProfile" className="block text-sm font-medium text-gray-700 mb-2">Flavor Profile</label>
//             <input
//               id="flavorProfile"
//               name="flavorProfile"
//               type="text"
//               value={formData.flavorProfile}
//               onChange={handleInputChange}
//               className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
//             />
//           </div>
//           <div>
//             <label htmlFor="tobaccoContent" className="block text-sm font-medium text-gray-700 mb-2">Tobacco Content (%) *</label>
//             <input
//               id="tobaccoContent"
//               name="tobaccoContent"
//               type="number"
//               value={formData.tobaccoContent}
//               onChange={handleInputChange}
//               className={`w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 transition-all bg-white shadow-sm ${
//                 fieldErrors.tobaccoContent ? "border-red-500" : "border-gray-300"
//               }`}
//               required
//               aria-invalid={fieldErrors.tobaccoContent ? "true" : "false"}
//             />
//             {fieldErrors.tobaccoContent && <p className="text-red-600 text-xs mt-1">{fieldErrors.tobaccoContent}</p>}
//           </div>
//           <div>
//             <label htmlFor="packType" className="block text-sm font-medium text-gray-700 mb-2">Pack Type *</label>
//             <input
//               id="packType"
//               name="packType"
//               type="text"
//               value={formData.packType}
//               onChange={handleInputChange}
//               className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
//               required
//               aria-invalid={fieldErrors.packType ? "true" : "false"}
//             />
//             {fieldErrors.packType && <p className="text-red-600 text-xs mt-1">{fieldErrors.packType}</p>}
//           </div>
//           <div>
//             <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-2">Stock *</label>
//             <input
//               id="stock"
//               name="stock"
//               type="number"
//               value={formData.stock}
//               onChange={handleInputChange}
//               className={`w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 transition-all bg-white shadow-sm ${
//                 fieldErrors.stock ? "border-red-500" : "border-gray-300"
//               }`}
//               required
//               aria-invalid={fieldErrors.stock ? "true" : "false"}
//             />
//             {fieldErrors.stock && <p className="text-red-600 text-xs mt-1">{fieldErrors.stock}</p>}
//           </div>
//           <div className="col-span-2">
//             <div className="flex items-center">
//               <input
//                 id="isFeatured"
//                 name="isFeatured"
//                 type="checkbox"
//                 checked={formData.isFeatured}
//                 onChange={handleCheckboxChange}
//                 className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-400"
//               />
//               <label htmlFor="isFeatured" className="ml-2 text-sm font-medium text-gray-700">Is Featured</label>
//             </div>
//           </div>
//           <div>
//             <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
//             <input
//               id="brand"
//               name="brand"
//               type="text"
//               value={formData.brand}
//               onChange={handleInputChange}
//               className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
//             />
//           </div>
//           <div className="col-span-2">
//             <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-2">Image URLs</label>
//             <textarea
//               id="images"
//               name="images"
//               value={imageInput}
//               onChange={handleImageInputChange}
//               className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
//               rows={3}
//               placeholder="Enter image URLs (one per line or comma-separated)"
//             />
//             <p className="text-xs text-gray-500 mt-1">Example: https://res.cloudinary.com/example/image1.jpg</p>
//             {fieldErrors.images && <p className="text-red-600 text-xs mt-1">{fieldErrors.images}</p>}
//           </div>
//         </div>
//         <div className="flex justify-end gap-4 mt-6">
//           <button
//             type="button"
//             onClick={onClose}
//             className="px-6 py-3 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 transition-all shadow-md font-medium"
//             disabled={isLoading}
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl hover:from-blue-700 hover:to-cyan-600 transition-all shadow-lg font-medium flex items-center"
//             disabled={isLoading}
//           >
//             {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
//             Add Product
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

"use client";
import { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import { Product, Category } from "./types";

interface AddProductProps {
  categories: Category[];
  onSubmit: (product: Product) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function AddProduct({ categories, onSubmit, onClose, isLoading }: AddProductProps) {
  const [formData, setFormData] = useState<Product>({
    _id: "",
    name: "",
    description: "",
    flavorProfile: "",
    tobaccoContent: 0,
    packType: "",
    stock: 0,
    isFeatured: false,
    category: "",
    brand: "",
    images: [],
  });
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [imageInput, setImageInput] = useState<string>("");

  useEffect(() => {
    if (categories.length === 0) {
      setError("No categories available. Please add categories first.");
    }
  }, [categories]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: name === "tobaccoContent" || name === "stock" ? Number(value) : value,
      }));
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    },
    []
  );

  const handleImageInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setImageInput(value);
    const urls = value
      .split(/[\n,]+/)
      .map((url) => url.trim())
      .filter((url) => url && /^https?:\/\/[^\s/$.?#].[^\s]*$/.test(url));
    setFormData((prev) => ({ ...prev, images: urls }));
    setFieldErrors((prev) => ({ ...prev, images: "" }));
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
    else if (!categories.find((cat) => cat._id === formData.category))
      errors.category = "Selected category is invalid.";
    if (formData.tobaccoContent < 0 || formData.tobaccoContent > 100)
      errors.tobaccoContent = "Tobacco content must be between 0 and 100.";
    if (formData.stock < 0) errors.stock = "Stock cannot be negative.";
    return errors;
  }, [formData, categories]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }
      setError(null);
      try {
        await onSubmit({ ...formData, _id: `temp-${Date.now()}` });
        setFormData({
          _id: "",
          name: "",
          description: "",
          flavorProfile: "",
          tobaccoContent: 0,
          packType: "",
          stock: 0,
          isFeatured: false,
          category: "",
          brand: "",
          images: [],
        });
        setImageInput("");
        onClose();
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to save product.");
      }
    },
    [formData, onSubmit, onClose, validateForm]
  );

  return (
    <div className="flex flex-col flex-grow">
      <h2 id="form-title" className="text-2xl font-bold text-gray-900 mb-6">
        Add New Product
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6 flex-grow">
        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg flex items-center border border-red-200">
            <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              id="categoryId"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
              required
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.categoryName}
                </option>
              ))}
            </select>
            {fieldErrors.category && <p className="text-red-600 text-xs mt-1">{fieldErrors.category}</p>}
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Product Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
              required
            />
            {fieldErrors.name && <p className="text-red-600 text-xs mt-1">{fieldErrors.name}</p>}
          </div>
          <div className="col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
              rows={4}
              required
            />
            {fieldErrors.description && <p className="text-red-600 text-xs mt-1">{fieldErrors.description}</p>}
          </div>
          <div>
            <label htmlFor="flavorProfile" className="block text-sm font-medium text-gray-700 mb-2">
              Flavor Profile
            </label>
            <input
              id="flavorProfile"
              name="flavorProfile"
              type="text"
              value={formData.flavorProfile}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
            />
          </div>
          <div>
            <label htmlFor="tobaccoContent" className="block text-sm font-medium text-gray-700 mb-2">
              Tobacco Content (%) *
            </label>
            <input
              id="tobaccoContent"
              name="tobaccoContent"
              type="number"
              value={formData.tobaccoContent}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
              required
            />
            {fieldErrors.tobaccoContent && <p className="text-red-600 text-xs mt-1">{fieldErrors.tobaccoContent}</p>}
          </div>
          <div>
            <label htmlFor="packType" className="block text-sm font-medium text-gray-700 mb-2">
              Pack Type *
            </label>
            <input
              id="packType"
              name="packType"
              type="text"
              value={formData.packType}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
              required
            />
            {fieldErrors.packType && <p className="text-red-600 text-xs mt-1">{fieldErrors.packType}</p>}
          </div>
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-2">
              Stock *
            </label>
            <input
              id="stock"
              name="stock"
              type="number"
              value={formData.stock}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
              required
            />
            {fieldErrors.stock && <p className="text-red-600 text-xs mt-1">{fieldErrors.stock}</p>}
          </div>
          <div className="col-span-2">
            <div className="flex items-center">
              <input
                id="isFeatured"
                name="isFeatured"
                type="checkbox"
                checked={formData.isFeatured}
                onChange={handleCheckboxChange}
                className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-400"
              />
              <label htmlFor="isFeatured" className="ml-2 text-sm font-medium text-gray-700">
                Is Featured
              </label>
            </div>
          </div>
          <div>
            <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
              Brand
            </label>
            <input
              id="brand"
              name="brand"
              type="text"
              value={formData.brand}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
            />
          </div>
          <div className="col-span-2">
            <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-2">
              Image URLs
            </label>
            <textarea
              id="images"
              name="images"
              value={imageInput}
              onChange={handleImageInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all bg-white shadow-sm"
              rows={3}
              placeholder="Enter image URLs (one per line or comma-separated)"
            />
            <p className="text-xs text-gray-500 mt-1">Example: https://res.cloudinary.com/example/image1.jpg</p>
            {fieldErrors.images && <p className="text-red-600 text-xs mt-1">{fieldErrors.images}</p>}
          </div>
        </div>
        <div className="flex justify-end gap-4 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-all shadow-md font-medium"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md font-medium flex items-center"
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
}