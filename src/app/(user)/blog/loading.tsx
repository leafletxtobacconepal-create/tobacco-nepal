export default function Loading() {
  return (
    <div className="min-h-screen bg-black animate-pulse">
      {/* Hero */}
      <section className="relative h-[400px] flex items-center justify-center bg-stone-950">
        <div className="text-center w-full max-w-2xl mx-auto px-4 space-y-4">
          <div className="h-10 bg-gray-700 rounded w-3/4 mx-auto" />
          <div className="h-5 bg-gray-700 rounded w-2/3 mx-auto" />
        </div>
      </section>

      {/* Article grid */}
      <section className="max-w-[1600px] mx-auto py-16 px-4 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-900 rounded-xl overflow-hidden">
              <div className="h-52 bg-gray-800" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-gray-700 rounded w-3/4" />
                <div className="h-4 bg-gray-700 rounded w-full" />
                <div className="h-4 bg-gray-700 rounded w-5/6" />
                <div className="flex items-center gap-3 pt-2">
                  <div className="h-3 bg-gray-700 rounded w-20" />
                  <div className="h-3 bg-gray-700 rounded w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-3 mt-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 w-10 bg-gray-800 rounded-xl" />
          ))}
        </div>
      </section>
    </div>
  );
}
