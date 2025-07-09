// "use client";
// import { Loader2 } from "lucide-react";

// interface DeleteConfirmModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onConfirm: () => void;
//   isLoading: boolean;
// }

// export default function DeleteConfirmModal({
//   isOpen,
//   onClose,
//   onConfirm,
//   isLoading,
// }: DeleteConfirmModalProps) {
//   if (!isOpen) return null;

//   return (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300 ease-in-out"
//       onClick={onClose}
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="delete-title"
//     >
//       <div
//         className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md transform transition-all duration-300 ease-in-out scale-100"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <h2 id="delete-title" className="text-2xl font-extrabold text-gray-900 mb-6 border-b-2 border-red-200 pb-4">
//           Confirm Delete
//         </h2>
//         <p className="text-gray-600 mb-6">Are you sure you want to delete this product? This action cannot be undone.</p>
//         <div className="flex justify-end gap-4">
//           <button
//             type="button"
//             onClick={onClose}
//             className="px-6 py-3 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 transition-all shadow-md font-medium"
//             disabled={isLoading}
//           >
//             Cancel
//           </button>
//           <button
//             type="button"
//             onClick={onConfirm}
//             className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-xl hover:from-red-700 hover:to-red-600 transition-all shadow-lg font-medium flex items-center"
//             disabled={isLoading}
//           >
//             {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { Loader2 } from "lucide-react";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, isLoading }: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-title"
    >
      <div
        className="bg-white rounded-lg p-6 max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="delete-title" className="text-xl font-bold text-gray-900 mb-4">
          Confirm Delete
        </h2>
        <p className="text-gray-600 mb-6">Are you sure you want to delete this product? This action cannot be undone.</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-all"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all flex items-center"
            disabled={isLoading}
          >
            {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}