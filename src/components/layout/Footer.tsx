import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer
            className="w-full py-8 text-white font-['Poppins']"
            style={{ backgroundColor: "#150D06" }}
        >
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row justify-between gap-10 mb-8">
                    <div className="flex-1 flex flex-col max-w-md">
                        <div className="mb-5">
                            <span className="text-2xl font-bold tracking-wide">
                                <span style={{ color: "#FF7700" }}>Tobacco</span>
                                <span style={{ color: "#FFC100" }}>World</span>
                            </span>
                        </div>
                        <p className="text-sm font-light mb-5 leading-relaxed text-justify" style={{ color: "#FFECB3" }}>
                            Discover genuine Nepalese tobacco items that arent found anywhere
                            else. Experience unique flavors that capture the spirit of Nepals
                            cultural legacy.
                        </p>
                        <div className="flex space-x-3">
                            {["facebook", "whatsappFooter"].map((platform) => {
                                if (platform === "whatsappFooter") {
                                    return (
                                        <a
                                            key={platform}
                                            href="https://wa.me/9779810298283"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 bg-amber-800/60 rounded-full flex items-center justify-center hover:bg-amber-700/80 transition-all duration-300 transform hover:-translate-y-1"
                                        >
                                            <Image
                                                src={`/images/${platform}.png`}
                                                alt={platform}
                                                width={18}
                                                height={18}
                                                className="opacity-90 hover:opacity-100 transition-opacity"
                                            />
                                        </a>
                                    );
                                }

                                return (
                                    <a
                                        key={platform}
                                        href="#"
                                        className="w-10 h-10 bg-amber-800/60 rounded-full flex items-center justify-center hover:bg-amber-700/80 transition-all duration-300 transform hover:-translate-y-1"
                                    >
                                        <Image
                                            src={`/images/${platform}.png`}
                                            alt={platform}
                                            width={18}
                                            height={18}
                                            className="opacity-90 hover:opacity-100 transition-opacity"
                                        />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
                        <div>
                            <h3
                                className="text-lg font-bold mb-4 tracking-wide"
                                style={{ color: "#FF7700" }}
                            >
                                Quick Links
                            </h3>
                            <ul className="space-y-3 text-sm" style={{ color: "#C28957" }}>
                                {[
                                    "Home",
                                    "Products",
                                    "About Us",
                                    "Gallery",
                                    "Export",
                                    "Contact Us",
                                ].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="hover:text-yellow-300 transition-colors duration-200">
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3
                                className="text-lg font-bold mb-4 tracking-wide"
                                style={{ color: "#FF7700" }}
                            >
                                Export
                            </h3>
                            <ul className="space-y-3 text-sm" style={{ color: "#C28957" }}>
                                <li>
                                    <a href="#" className="hover:text-yellow-300 transition-colors duration-200">
                                        Export Process
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-yellow-300 transition-colors duration-200">
                                        Documentation
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-yellow-300 transition-colors duration-200">
                                        Certifications
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3
                                className="text-lg font-bold mb-4 tracking-wide"
                                style={{ color: "#FF7700" }}
                            >
                                Legal
                            </h3>
                            <ul className="space-y-3 text-sm" style={{ color: "#C28957" }}>
                                <li>
                                    <a href="#" className="hover:text-yellow-300 transition-colors duration-200">
                                        Terms & Conditions
                                    </a>
                                </li>
                                {/* <li>
                                    <a href="#" className="hover:text-yellow-300 transition-colors duration-200">
                                        Privacy Policy
                                    </a>
                                </li> */}
                                {/* <li>
                                    <a href="#" className="hover:text-yellow-300 transition-colors duration-200">
                                        Age Restriction
                                    </a>
                                </li> */}
                            </ul>
                        </div>
                    </div>
                </div>

                <div
                    className="rounded-lg p-4 mb-8 flex items-center justify-center"
                    style={{ backgroundColor: "#522D0C" }}
                >
                    <div className="flex items-center gap-3 max-w-2xl">
                        <div className="flex-shrink-0">
                            <div className="w-8 h-8 rounded-full bg-amber-700 flex items-center justify-center">
                                <span className="text-lg font-bold">!</span>
                            </div>
                        </div>
                        <p className="text-white text-base font-medium text-center">
                            Warning: These products contain Nicotine. Nicotine is an addictive chemical.
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center text-xs">
                        <div className="mb-3 md:mb-0 text-gray-300">
                            All Right Reserved @ Uchha Himal Product Pvt. Ltd.
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 mb-3 md:mb-0">
                            <a href="#" className="text-amber-200 hover:text-yellow-400 transition-colors duration-200">
                                Privacy Policy
                            </a>
                            {/* <a href="#" className="text-amber-200 hover:text-yellow-400 transition-colors duration-200">
                                Terms of Service
                            </a>
                            <a href="#" className="text-amber-200 hover:text-yellow-400 transition-colors duration-200">
                                User Agreement
                            </a> */}
                        </div>
                        <div className="text-gray-400">
                            Powered By: <span className="text-amber-200">
                                <Link href="https://www.leafletdigital.com/" target="_blank">
                                    LeafletDigitalSolutions
                                </Link>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

