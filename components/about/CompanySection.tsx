import Image from "next/image"

export default function CompanySection() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-[#EAB308] font-['Poppins']">Uccha Himal Product</h2>

            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                Founded in 1923, Heritage Tobacco Company has been at the forefront of premium tobacco cultivation and
                processing. Our commitment to quality, tradition, and craftsmanship has made us a trusted name in the
                industry for nearly a century.
              </p>

              <p className="text-lg leading-relaxed">
                From our humble beginnings as a small family farm to becoming one of the most respected tobacco
                companies globally, we continue to honor our heritage while embracing innovation and sustainable
                practices.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#EAB308] mb-2">10+</div>
                <div className="text-sm text-gray-400 leading-tight">
                  Years of
                  <br />
                  Excellence
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#EAB308] mb-2">50+</div>
                <div className="text-sm text-gray-400 leading-tight">
                  Countries
                  <br />
                  Served
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#EAB308] mb-2">1000+</div>
                <div className="text-sm text-gray-400 leading-tight">Employees</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className=" rounded-2xl p-1">
              <div className="">
                <Image
                  src="/images/about.png"
                  alt="Tobacco processing facility"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
