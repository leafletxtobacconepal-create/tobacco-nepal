import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="w-full bg-stone-950 shadow-md py-16 relative" style={{ backgroundImage: 'url(/images/image.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <h1 className="text-[#DF954E] text-5xl font-bold font-['Poppins'] leading-tight mb-6">Premium Himalayan Tobacco</h1>
        <p className="text-[#F7E2A2] text-xl font-medium font-['Montserrat'] leading-7 mb-12 max-w-3xl mx-auto">
          Experience the finest quality tobacco products sourced from the pristine Himalayan mountains. Our traditional methods and sustainable practices ensure exceptional quality in every product.
        </p>
        <div className="flex justify-center space-x-4 p-4">
          <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
            View Products
          </button>
          <button className="bg-black text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#BE6B22] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
            Learn More
          </button>
        </div>
      </div>
      <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
    </section>
  );
}