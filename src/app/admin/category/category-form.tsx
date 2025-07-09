"use client"
import AddCategory from "./addcategory"
import EditCategory from "./editcategory"
import type { Category } from "../../types"

interface CategoryFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (category: Category) => Promise<void>
  initialCategory?: Category
  isLoading: boolean
}

export default function CategoryForm({ isOpen, onClose, onSubmit, initialCategory, isLoading }: CategoryFormProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-y-auto max-h-[90vh] p-8">
          {initialCategory ? (
            <EditCategory
              initialCategory={initialCategory}
              onSubmit={onSubmit}
              onClose={onClose}
              isLoading={isLoading}
            />
          ) : (
            <AddCategory onSubmit={onSubmit} onClose={onClose} isLoading={isLoading} />
          )}
        </div>
      </div>
    </div>
  )
}
