import Image from "next/image"

interface BlogContentSectionProps {
  heading: string
  paragraphs: string[]
  image: string
  imagePosition: "left" | "right"
}

export default function BlogContentSection({ heading, paragraphs, image, imagePosition }: BlogContentSectionProps) {
  const isImageRight = imagePosition === "right"

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
          isImageRight ? "md:grid-flow-col" : "md:grid-flow-col-dense"
        }`}
      >
        <div className={`${isImageRight ? "order-1 md:order-1" : "order-1 md:order-2"}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#FF7700] mb-6">{heading}</h2>
          <div className="space-y-6">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="text-[#ffff] text-base md:text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className={`${isImageRight ? "order-2 md:order-2" : "order-2 md:order-1"}`}>
          <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden ">
            <Image src={image } alt={heading} fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
