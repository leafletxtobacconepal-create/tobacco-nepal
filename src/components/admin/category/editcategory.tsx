"use client"
import { useState, useCallback } from "react"
import type React from "react"

import { Loader2, Save, X } from "lucide-react"
import { Category } from "@/app/types"


interface EditCategoryProps {
  initialCategory: Category
  onSubmit: (category: Category) => Promise<void>
  onClose: () => void
  isLoading: boolean
}

export default function EditCategory({ initialCategory, onSubmit, onClose, isLoading }: EditCategoryProps) {
  const [formData, setFormData] = useState<Category>({ ...initialCategory })
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({})

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setFieldErrors((prev) => ({ ...prev, [name]: "" }))
  }, [])

  const validateForm = useCallback(() => {
    const errors: { [key: string]: string } = {}
    if (!formData.categoryName.trim()) {
      errors.categoryName = "Category name is required."
    } else if (formData.categoryName.length > 255) {
      errors.categoryName = "Category name must be at most 255 characters."
    }
    return errors
  }, [formData])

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
        setError(err instanceof Error ? err.message : "Failed to update category.")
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
            Edit Category
          </h2>
          <p className="text-gray-600 mt-2">Update category information</p>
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

        <div className="space-y-6">
          <div>
            <label htmlFor="categoryName" className="block text-sm font-semibold text-gray-700 mb-3">
              Category Name *
            </label>
            <input
              id="categoryName"
              name="categoryName"
              type="text"
              value={formData.categoryName}
              onChange={handleInputChange}
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm text-lg"
              placeholder="Enter category name"
              required
              maxLength={255}
            />
            {fieldErrors.categoryName && <p className="text-red-600 text-sm mt-2">{fieldErrors.categoryName}</p>}
            <p className="text-sm text-gray-500 mt-2">
              Update the category name to better reflect its purpose or organization.
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
            <h3 className="text-lg font-semibold text-yellow-900 mb-2">Important Note</h3>
            <p className="text-sm text-yellow-800">
              Changing the category name will not affect the products already assigned to this category. All existing
              product associations will remain intact.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold shadow-sm cursor-pointer"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 cursor-pointer"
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
                Update Category
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
