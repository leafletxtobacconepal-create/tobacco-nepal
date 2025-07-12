

"use client"
import { useState, useCallback } from "react"
import { Loader2, Save, X } from 'lucide-react'

import { Product, Category } from "../../types"

interface EditProductProps {
  initialProduct: Product
  categories: Category[]
  onSubmit: (product: Product) => Promise<void>
  onClose: () => void
  isLoading: boolean
}

export default function EditProduct({ initialProduct, categories, onSubmit, onClose, isLoading }: EditProductProps) {
  const [formData, setFormData] = useState<Product>({ ...initialProduct, images: initialProduct.images || [] })
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({})
  const [imageInput, setImageInput] = useState<string>(initialProduct.images?.join("\n") || "")

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target
      setFormData((prev) => ({
        ...prev,
        [name]: name === "tobaccoContent" || name === "stock" ? Number(value) : value,
      }))
      setFieldErrors((prev) => ({ ...prev, [name]: "" }))
    },
    [],
  )

  const handleImageInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setImageInput(value)
    const urls = value
      .split(/[\n,]+/)
      .map((url) => url.trim())
      .filter((url) => url && /^https?:\/\/[^\s/$.?#].[^\s]*$/.test(url))
    setFormData((prev) => ({ ...prev, images: urls }))
    setFieldErrors((prev) => ({ ...prev, images: "" }))
  }, [])

  const handleCheckboxChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, isFeatured: e.target.checked }))
  }, [])

  const validateForm = useCallback(() => {
<<<<<<< Updated upstream
    const errors: { [key: string]: string } = {}
    if (!formData.name) errors.name = "Product name is required."
    if (!formData.description) errors.description = "Description is required."
    if (!formData.packType) errors.packType = "Pack type is required."
    if (!formData.category) errors.category = "Category is required."
    else if (!categories.find((cat) => cat._id === formData.category))
      errors.category = "Selected category is invalid."
    if (formData.tobaccoContent < 0 || formData.tobaccoContent > 100)
      errors.tobaccoContent = "Tobacco content must be between 0 and 100."
    if (formData.stock < 0) errors.stock = "Stock cannot be negative."
    return errors
  }, [formData, categories])
=======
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

    if ((formData.images?.length || 0) + (formData.imageFiles?.length || 0) > 5) {
      errors.images = "Maximum 5 images allowed.";
    }
    return errors;
  }, [formData, categories]);
>>>>>>> Stashed changes

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      const errors = validateForm()
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors)
        return
      }
      setError(null)
      try {
        await onSubmit(formData)
        onClose()
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to update product.")
      }
    },
    [formData, onSubmit, onClose, validateForm],
  )

  return (
    <div className="flex flex-col h-full">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">Basic Information</h3>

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
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
              {fieldErrors.category && <p className="text-red-600 text-sm mt-2">{fieldErrors.category}</p>}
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
              />
              {fieldErrors.name && <p className="text-red-600 text-sm mt-2">{fieldErrors.name}</p>}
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
              />
              {fieldErrors.description && <p className="text-red-600 text-sm mt-2">{fieldErrors.description}</p>}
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
            <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">Specifications</h3>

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
                />
                {fieldErrors.tobaccoContent && <p className="text-red-600 text-sm mt-2">{fieldErrors.tobaccoContent}</p>}
              </div>

<<<<<<< Updated upstream
              <div>
                <label htmlFor="stock" className="block text-sm font-semibold text-gray-700 mb-3">
                  Stock *
                </label>
                <input
                  id="stock"
                  name="stock"
                  type="number"
                  value={formData.stock}
                  onChange={handleInputChange}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                  required
                />
                {fieldErrors.stock && <p className="text-red-600 text-sm mt-2">{fieldErrors.stock}</p>}
              </div>
=======

>>>>>>> Stashed changes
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
              />
              {fieldErrors.packType && <p className="text-red-600 text-sm mt-2">{fieldErrors.packType}</p>}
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
                />
                <label htmlFor="isFeatured" className="ml-3 text-sm font-semibold text-gray-700">
                  Mark as Featured Product
                </label>
              </div>
              <p className="text-xs text-gray-600 mt-2 ml-8">Featured products will be highlighted in the catalog</p>
            </div>
          </div>
        </div>

        {/* Images Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-3">Product Images</h3>
          <div>
            <label htmlFor="images" className="block text-sm font-semibold text-gray-700 mb-3">
              Image URLs
            </label>
            <textarea
              id="images"
              name="images"
              value={imageInput}
              onChange={handleImageInputChange}
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm resize-none"
              rows={4}
              placeholder="Enter image URLs (one per line or comma-separated)&#10;Example:&#10;https://res.cloudinary.com/example/image1.jpg&#10;https://res.cloudinary.com/example/image2.jpg"
            />
            <p className="text-sm text-gray-500 mt-2">
              Add multiple image URLs to create a gallery for your product. Use high-quality images for best results.
            </p>
            {fieldErrors.images && <p className="text-red-600 text-sm mt-2">{fieldErrors.images}</p>}
          </div>
        </div>

        {/* Action Buttons */}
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
  )
}
