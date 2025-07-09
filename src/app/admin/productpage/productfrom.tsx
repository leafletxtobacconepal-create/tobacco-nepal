// "use client";
// import AddProduct from "./addproduct";
// import EditProduct from "./editproduct";
// import { Product, Category } from "./types";

// interface ProductFormProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSubmit: (product: Product) => Promise<void>;
//   initialProduct?: Product;
//   categories: Category[];
//   isLoading: boolean;
// }

// export default function ProductForm({
//   isOpen,
//   onClose,
//   onSubmit,
//   initialProduct,
//   categories,
//   isLoading,
// }: ProductFormProps) {
//   if (!isOpen) return null;

//   return (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300 ease-in-out"
//       onClick={onClose}
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="form-title"
//     >
//       <div
//         className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-y-auto scroll-smooth"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {initialProduct ? (
//           <EditProduct
//             initialProduct={initialProduct}
//             categories={categories}
//             onSubmit={onSubmit}
//             onClose={onClose}
//             isLoading={isLoading}
//           />
//         ) : (
//           <AddProduct
//                   categories={categories}
//             onSubmit={onSubmit}
//             onClose={onClose}
//             isLoading={isLoading}
//           />
//         )}
//       </div>
//     </div>
//   );
// }
"use client";
import AddProduct from "./addproduct";
import EditProduct from "./editproduct";
import { Product, Category } from "./types";

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: Product) => Promise<void>;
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
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div
        className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {initialProduct ? (
          <EditProduct
            initialProduct={initialProduct}
            categories={categories}
            onSubmit={onSubmit}
            onClose={onClose}
            isLoading={isLoading}
          />
        ) : (
          <AddProduct
            categories={categories}
            onSubmit={onSubmit}
            onClose={onClose}
            isLoading={isLoading}
          />
        )}
      </div>
    </div>
  );
}