export default function Loading() {
  return (
    <div className="min-h-screen bg-black animate-pulse">
      {/* Hero */}
      <section className="relative h-[500px] bg-gray-900 flex items-center justify-center text-center px-4">
        <div className="space-y-4 w-full max-w-xl">
          <div className="h-10 bg-gray-700 rounded w-2/3 mx-auto" />
          <div className="h-5 bg-gray-700 rounded w-4/5 mx-auto" />
          <div className="flex justify-center gap-4 pt-2">
            <div className="h-10 w-36 bg-gray-700 rounded-lg" />
            <div className="h-10 w-36 bg-gray-700 rounded-lg" />
          </div>
        </div>
      </section>

      {/* Video grid */}
      <section className="py-8 px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800">
              <div className="h-64 bg-gray-800" />
              <div className="p-4 space-y-2">
                <div className="h-5 bg-gray-700 rounded w-3/4" />
                <div className="h-4 bg-gray-700 rounded w-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-3 mt-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-12 w-12 bg-gray-800 rounded-xl" />
          ))}
        </div>
      </section>
    </div>
  );
}
