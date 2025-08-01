
  "use client";
  import AddBlog from "./Addblogs";
  import EditBlog from "./editblog";
  import { Blog } from "../../../../types";

  interface BlogFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (blog: Blog & { coverImageFile?: File; imageFiles?: File[]; imagesToDelete?: string[] }) => Promise<void>;
    initialBlog?: Blog;
    isLoading: boolean;
  }

  export default function BlogForm({ isOpen, onClose, onSubmit, initialBlog, isLoading }: BlogFormProps) {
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
            {initialBlog ? (
              <EditBlog initialBlog={initialBlog} onSubmit={onSubmit} onClose={onClose} isLoading={isLoading} />
            ) : (
              <AddBlog onSubmit={onSubmit} onClose={onClose} isLoading={isLoading} />
            )}
          </div>
        </div>
      </div>
    );
  }
  