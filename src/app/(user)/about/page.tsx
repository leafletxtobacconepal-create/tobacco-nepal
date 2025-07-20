
import HeroSection from "../../../../components/about/HeroSection"
import CompanySection from "../../../../components/about/CompanySection"
import LeadershipSection from "../../../../components/about/LeaderShipSection"
import CoreValuesSection from "../../../../components/about/CoreValues"


export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black">
      <HeroSection />
      <CompanySection />
      <LeadershipSection />
      <CoreValuesSection />
 
    </div>
  )
}
