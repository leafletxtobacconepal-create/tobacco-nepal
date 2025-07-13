import Image from "next/image"

const leaders = [
  {
    name: "Ram Puri",
    title: "Chief Executive Officer",
    description: "Leading the company with 25+ years of industry experience and a passion for sustainable growth.",
    image: "/placeholder.svg?height=200&width=200"
  },
  {
    name: "Nirajan",
    title: "Chief Operating Officer", 
    description: "Overseeing operations with expertise in supply chain management and quality assurance.",
    image: "/placeholder.svg?height=200&width=200"
  },
  {
    name: "Michael Rodriguez",
    title: "Chief Technology Officer",
    description: "Driving innovation and modernization while preserving traditional craftsmanship methods.",
    image: "/placeholder.svg?height=200&width=200"
  }
]

export default function LeadershipSection() {
  return (
    <section className="py-2">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#EAB308] mb-6 font-['Poppins']">
            Leadership Team
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the experienced professionals who guide our companys vision and growth.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-12">
          {leaders.map((leader, index) => (
            <div key={index} className="text-center group">
              {/* Profile Image */}
              <div className="relative mb-6 mx-auto w-48 h-48">
                <div className="absolute inset-0 bg-gradient-to-br from-[#EAB308] to-[#D2863C] rounded-full p-1">
                  <div className="w-full h-full bg-white rounded-full p-2">
                    <Image
                      src={leader.image || "/placeholder.svg"}
                      alt={leader.name}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-[#D2863C]   font-['Poppins']">
                  {leader.name}
                </h3>
                <p className="  text-[#EAB308] font-semibold text-lg">
                  {leader.title}
                </p>
                <p className="text-gray-300 leading-relaxed">
                  {leader.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
