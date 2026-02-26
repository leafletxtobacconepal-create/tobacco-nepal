export default function Loading() {
  return (
    <div className="min-h-screen bg-black animate-pulse">
      <div className="max-w-[1600px] mx-auto px-6 py-12">
        {/* Back button */}
        <div className="h-5 w-36 bg-gray-700 rounded mb-8" />

        {/* Product detail — two columns */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Image gallery */}
          <div className="space-y-3">
            <div className="h-96 bg-gray-800 rounded-xl" />
            <div className="grid grid-cols-4 gap-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-20 bg-gray-800 rounded-lg" />
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="space-y-6">
            <div className="h-10 bg-gray-700 rounded w-2/3" />
            <div className="h-5 bg-gray-700 rounded w-24" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-800 rounded w-full" />
              <div className="h-4 bg-gray-800 rounded w-5/6" />
              <div className="h-4 bg-gray-800 rounded w-4/5" />
              <div className="h-4 bg-gray-800 rounded w-full" />
            </div>
            <div className="h-12 w-40 bg-gray-700 rounded-lg mt-6" />
          </div>
        </div>

        {/* Similar products */}
        <div className="h-8 bg-gray-700 rounded w-48 mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-900 rounded-xl overflow-hidden">
              <div className="h-48 bg-gray-800" />
              <div className="p-4 space-y-2">
                <div className="h-5 bg-gray-700 rounded w-3/4" />
                <div className="h-4 bg-gray-700 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
