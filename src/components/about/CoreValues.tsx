import { Award, HouseIcon, Leaf, Handshake } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Quality",
    description: "Uncompromising commitment to excellence in every product we create.",
  },
  {
    icon: HouseIcon,
    title: "Heritage",
    description: "Honoring our rich history while building for the future.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Responsible practices that protect our environment and communities.",
  },
  {
    icon: Handshake,
    title: "Integrity",
    description: "Honest, transparent relationships with all our stakeholders.",
  },
]

export default function CoreValuesSection() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#EAB308] mb-6 font-['Poppins']">Our Core Values</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The principles that define who we are and guide everything we do.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              {/* Icon */}
              <div className="relative mb-6 mx-auto w-20 h-20">
                <div className="absolute inset-0 bg-[#D2863C] rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-[#EAB308]/30 transition-all duration-300">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-[#EAB308] font-['Poppins'] group-hover:text-[#F59E0B] transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
