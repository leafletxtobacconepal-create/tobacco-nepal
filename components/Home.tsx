import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Header/Navigation */}
      <header className="w-full h-20 bg-stone-900 shadow-md relative">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-3xl font-semibold font-['Saira_SemiCondensed']">
              <span className="text-yellow-500">UcchaHimal</span>
              <span className="text-yellow-800">Product</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative">
              <div className="text-white text-base font-bold font-['Poppins'] px-2.5 py-2">Home</div>
              <div className="w-14 h-0.5 bg-orange-200 rounded-full absolute -bottom-1 left-1/2 transform -translate-x-1/2"></div>
            </div>
            <a href="#" className="text-white text-base font-bold font-['Poppins'] px-2.5 py-2 hover:text-yellow-400">Products</a>
            <a href="#" className="text-white text-base font-bold font-['Poppins'] px-2.5 py-2 hover:text-yellow-400">Blog</a>
            <div className="relative group">
              <button className="text-white text-base font-bold font-['Poppins'] px-2.5 py-2 hover:text-yellow-400 flex items-center">
                Gallery ˯
              </button>
              <div className="absolute top-full left-0 mt-2 w-36 bg-stone-800 rounded-lg border border-stone-500 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <a href="#" className="block px-4 py-2 text-white text-base font-medium font-['Poppins'] hover:bg-stone-700">Photo Gallery</a>
                <a href="#" className="block px-4 py-2 text-white text-base font-medium font-['Poppins'] hover:bg-stone-700">Video Gallery</a>
              </div>
            </div>
            <a href="#" className="text-white text-base font-bold font-['Poppins'] px-2.5 py-2 hover:text-yellow-400">About</a>
            <a href="#" className="text-white text-base font-bold font-['Poppins'] px-2.5 py-2 hover:text-yellow-400">Brands</a>
            <a href="#" className="text-white text-base font-bold font-['Poppins'] px-2.5 py-2 hover:text-yellow-400">Contact</a>
          </nav>
          
          <button className="bg-yellow-500 text-white text-base font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-600 transition-colors">
            Inquire Now
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full">
        {/* Our Story Section */}
        <section className="w-full bg-stone-950 shadow-md py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-orange-400 text-5xl font-bold font-['Poppins'] leading-tight mb-8">Our Story</h2>
                <p className="text-yellow-900 text-xl font-semibold font-['Montserrat'] leading-7 mb-8">
                  Founded in 1985, Himalayan Tobacco has been cultivating and processing premium tobacco in the pristine foothills of the Himalayas for over three decades. Our journey began with a simple mission: to produce the finest quality tobacco products while preserving traditional farming methods.
                </p>
                <button className="bg-yellow-500 text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-600 transition-colors">
                  Learn Our Story
                </button>
              </div>
              <div className="flex justify-center">
                <div className="relative w-full max-w-[618px] h-[400px]">
                  <Image 
                    src="/images/Our-Story.png" 
                    alt="Our Story"
                    fill
                    className="object-cover rounded-2xl shadow-[0px_4px_25px_1px_rgba(98,52,17,0.75)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="w-full bg-black shadow-md py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-orange-400 text-5xl font-bold font-['Poppins'] leading-tight mb-6">Our Global Reach</h2>
              <p className="text-yellow-500 text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto">
                We provide comprehensive tobacco export services to distributors and businesses worldwide, ensuring quality products reach global markets.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-yellow-500 text-4xl font-bold font-['Montserrat'] leading-10 mb-2">30+</div>
                <div className="text-amber-700 text-base font-semibold font-['Montserrat'] leading-tight">Countries Served</div>
              </div>
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-yellow-500 text-4xl font-bold font-['Montserrat'] leading-10 mb-2">5</div>
                <div className="text-amber-700 text-base font-semibold font-['Montserrat'] leading-tight">Continents</div>
              </div>
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-yellow-500 text-4xl font-bold font-['Montserrat'] leading-10 mb-2">15+</div>
                <div className="text-amber-700 text-base font-semibold font-['Montserrat'] leading-tight">Years of Export</div>
              </div>
              <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
                <div className="text-yellow-500 text-4xl font-bold font-['Montserrat'] leading-10 mb-2">100+</div>
                <div className="text-amber-700 text-base font-semibold font-['Montserrat'] leading-tight">Global Partners</div>
              </div>
            </div>
            
            <div className="text-center">
              <button className="bg-orange-400 text-white text-base font-semibold font-['Poppins'] px-8 py-4 rounded-lg shadow-lg hover:bg-orange-500 transition-colors">
                View Products
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-gradient-to-l from-stone-950 to-stone-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <div className="mb-4">
                <span className="text-orange-500 text-2xl font-bold font-['Poppins'] tracking-wide">UchhaHimal</span>
                <span className="text-yellow-400 text-2xl font-bold font-['Poppins'] tracking-wide">Product</span>
              </div>
<p className="text-yellow-100 text-sm font-normal font-['Poppins'] tracking-wide mb-6">
  Discover genuine Nepalese tobacco items that aren&apos;t found anywhere else. Experience unique flavors that capture the spirit of Nepal&apos;s cultural legacy.
</p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-amber-700/50 rounded-lg flex items-center justify-center hover:bg-amber-600/60 transition-colors">
                  <Image src="/images/facebook-icon-footer.png" alt="Facebook" width={20} height={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-amber-700/50 rounded-lg flex items-center justify-center hover:bg-amber-600/60 transition-colors">
                  <Image src="/images/instagram-icon-footer.png" alt="Instagram" width={20} height={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-amber-700/50 rounded-lg flex items-center justify-center hover:bg-amber-600/60 transition-colors">
                  <Image src="/images/twitter-icon-footer.png" alt="Instagram" width={20} height={20} />
                </a>
                
              </div>
            </div>


            {/* Quick Links */}
            <div>
              <h3 className="text-orange-500 text-xl font-bold font-['Poppins'] tracking-wide mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Home</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Products</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">About Us</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Gallery</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Export</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Contact Us</a></li>
              </ul>
            </div>

            {/* Export */}
            <div>
              <h3 className="text-orange-500 text-xl font-bold font-['Poppins'] tracking-wide mb-4">Export</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Export Process</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Documentation</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Certifications</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-orange-500 text-xl font-bold font-['Poppins'] tracking-wide mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Terms & Conditions</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Privacy Policy</a></li>
                <li><a href="#" className="text-orange-400 text-xs font-bold font-['Poppins'] tracking-tight hover:text-orange-300">Age Restriction</a></li>
              </ul>
            </div>
          </div>

          {/* Warning Banner */}
          <div className="bg-yellow-950 rounded-lg p-4 mb-6">
            <p className="text-white text-base font-semibold font-['Inter'] text-center">
              Warning: These products contain Nicotine, Nicotine is an addictive chemical.
            </p>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-neutral-600 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-white text-xs font-medium font-['Poppins']">
                © 2025 UchhaHimal Product Nepal. All rights reserved.
              </div>
              <div className="flex space-x-4">
                <a href="#" className="text-white text-xs font-normal font-['Poppins'] hover:text-yellow-400">Privacy Policy</a>
                <a href="#" className="text-white text-xs font-normal font-['Poppins'] hover:text-yellow-400">Terms of Service</a>
                <a href="#" className="text-white text-xs font-normal font-['Inter'] hover:text-yellow-400">User Agreement</a>
              </div>
              <div className="text-white text-xs font-medium font-['Poppins']">
                Powered By: LeafletDigitalSolutions
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}