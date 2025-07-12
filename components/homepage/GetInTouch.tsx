export default function GetInTouch() {
  return (
    <section className="w-full bg-black shadow-md py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-[#FBBF8A] text-5xl font-bold font-['Poppins'] leading-tight mb-6">Get in Touch</h2>
        <p className="text-[#F98C2C] text-xl font-medium font-['Montserrat'] leading-7 mb-8 max-w-3xl mx-auto">
          Discover the best assortment of high-quality tobacco products, carefully chosen for enthusiasts who appreciate authenticity, heritage, and workmanship.
        </p>
        <div className="bg-black flex justify-center space-x-4 p-4">
          <button className="bg-[#DE8855] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-[#C76F44] transition-colors">
            Contact Us
          </button>
          <button className="bg-black text-[#EAB308] text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-lg border-2 border-[#EAB308] shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:bg-gray-800 transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}