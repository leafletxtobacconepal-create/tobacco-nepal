export default function Loading() {
  return (
    <div className="min-h-screen bg-black animate-pulse">
      {/* Hero */}
      <section className="relative h-[500px] bg-gray-900 flex items-end">
        <div className="absolute inset-0 bg-gray-800" />
        <div className="relative z-10 max-w-[1600px] mx-auto px-8 md:px-16 pb-12 w-full space-y-4">
          <div className="h-5 bg-gray-700 rounded w-24" />
          <div className="h-10 bg-gray-700 rounded w-2/3" />
          <div className="h-5 bg-gray-700 rounded w-1/2" />
          <div className="flex gap-4 pt-2">
            <div className="h-4 bg-gray-700 rounded w-20" />
            <div className="h-4 bg-gray-700 rounded w-28" />
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-[1600px] mx-auto px-8 md:px-16 py-12 space-y-6">
        <div className="h-5 bg-gray-800 rounded w-full" />
        <div className="h-5 bg-gray-800 rounded w-11/12" />
        <div className="h-5 bg-gray-800 rounded w-4/5" />
        <div className="h-5 bg-gray-800 rounded w-full" />
        <div className="h-5 bg-gray-800 rounded w-3/4" />
        <div className="h-72 bg-gray-800 rounded-xl w-full mt-6" />
        <div className="h-5 bg-gray-800 rounded w-full" />
        <div className="h-5 bg-gray-800 rounded w-5/6" />
      </div>

      {/* Related Articles */}
      <section className="max-w-[1600px] mx-auto px-8 md:px-16 py-12">
        <div className="h-7 bg-gray-800 rounded w-48 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-900 rounded-xl overflow-hidden">
              <div className="h-48 bg-gray-800" />
              <div className="p-4 space-y-3">
                <div className="h-5 bg-gray-700 rounded w-3/4" />
                <div className="h-4 bg-gray-700 rounded w-full" />
                <div className="h-3 bg-gray-700 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
