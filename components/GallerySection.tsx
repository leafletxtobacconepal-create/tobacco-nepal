export default function GallerySection() {
  return (
    <section className="w-full bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-[#BE6B22] text-5xl font-bold mb-6">Gallery</h2>
        <p className="text-[#EAB308] text-xl font-medium mb-8 max-w-3xl mx-auto">
          Discover how we grow, process, and share our tobacco through short videos that highlight our story, people, and passion.
        </p>
        <div className="flex justify-between items-center my-4">
          <div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">Photo Gallery</div>
          <a href="#" className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
          <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
          <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
        </div>
        <div className="flex justify-between items-center my-4">
          <div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">Video Gallery</div>
          <a href="#" className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
          <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
          <div className="relative w-full h-64 bg-gray-700 rounded-lg"></div>
        </div>
      </div>
    </section>
  );
}