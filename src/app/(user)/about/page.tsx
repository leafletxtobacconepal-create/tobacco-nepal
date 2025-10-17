
import CompanySection from "@/components/about/CompanySection"
import CorePrinciples from "@/components/about/CorePrinciples"
// import CoreValuesSection from "@/components/about/CoreValues"
import HeroSection from "@/components/about/HeroSection"


export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black">
      <HeroSection />
      <CompanySection />
      {/* <CoreValuesSection /> */}
      <CorePrinciples />
    </div>
  )
}
