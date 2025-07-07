import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-l from-stone-950 to-stone-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <span className="text-orange-500 text-2xl font-bold font-['Poppins'] tracking-wide">
                UchhaHimal
              </span>
              <span className="text-yellow-400 text-2xl font-bold font-['Poppins'] tracking-wide">
                Product
              </span>
            </div>
            <p className="text-yellow-100 text-sm font-normal font-['Poppins'] tracking-wide mb-6">
              Discover genuine Nepalese tobacco items that aren't found anywhere
              else. Experience unique flavors that capture the spirit of Nepal's
              cultural legacy.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-amber-700/50 rounded-lg flex items-center justify-center hover:bg-amber-600/60 transition-colors"
              >
                <Image
                  src="/images/facebook.png"
                  alt="Facebook"
                  width={20}
                  height={20}
                />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-amber-700/50 rounded-lg flex items-center justify-center hover:bg-amber-600/60 transition-colors"
              >
                <Image
                  src="/images/instagram.png"
                  alt="Instagram"
                  width={20}
                  height={20}
                />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-amber-700/50 rounded-lg flex items-center justify-center hover:bg-amber-600/60 transition-colors"
              >
                <Image
                  src="/images/twitter.png"
                  alt="Twitter"
                  width={20}
                  height={20}
                />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-orange-500 text-xl font-bold font-['Poppins'] tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Export
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-orange-500 text-xl font-bold font-['Poppins'] tracking-wide mb-4">
              Export
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Export Process
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Certifications
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-orange-500 text-xl font-bold font-['Poppins'] tracking-wide mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300"
                >
                  Age Restriction
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="bg-yellow-950 rounded-lg p-4 mb-6">
          <p className="text-white text-base font-semibold font-['Inter'] text-center">
            Warning: These products contain Nicotine, Nicotine is an addictive
            chemical.
          </p>
        </div>
        <div className="border-t border-neutral-900 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white text-xs font-medium font-['Poppins']">
              © 2025 UchhaHimal Product Nepal. All rights reserved.
            </div>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-white text-xs font-normal font-['Poppins'] hover:text-yellow-400"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white text-xs font-normal font-['Poppins'] hover:text-yellow-400"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-white text-xs font-normal font-['Inter'] hover:text-yellow-400"
              >
                User Agreement
              </a>
            </div>
            <div className="text-white text-xs font-medium font-['Poppins']">
              Powered By: LeafletDigitalSolutions
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
