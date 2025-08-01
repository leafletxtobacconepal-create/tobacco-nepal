export default function HeroSection() {
  return (
    <section className="relative py-20 ">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#D2863C]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-[#EAB308] mb-6 font-['Poppins']">Brands</h1>
        <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
          Have questions about our products or export services? Our team is here to help and ready to assist you.
        </p>
      </div>
    </section>
  )
}
