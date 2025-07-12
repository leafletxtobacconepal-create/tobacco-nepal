"use client";
import AddProduct from "./addproduct";
import EditProduct from "./editproduct";
import { Product, Category } from "../../../src/app/types";

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: Product & { imageFiles?: File[] }) => Promise<void>;
  initialProduct?: Product;
  categories: Category[];
  isLoading: boolean;
}

export default function ProductForm({
 

 isOpen,
  onClose,
  onSubmit,
  initialProduct,
  categories,
  isLoading,
}: ProductFormProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-y-auto max-h-[90vh] p-8">
          {initialProduct ? (
            <EditProduct
              initialProduct={initialProduct}
              categories={categories}
              onSubmit={onSubmit}
              onClose={onClose}
              isLoading={isLoading}
            />
          ) : (
            <AddProduct categories={categories} onSubmit={onSubmit} onClose={onClose} isLoading={isLoading} />
          )}
        </div>
      </div>
    </div>
  );
}