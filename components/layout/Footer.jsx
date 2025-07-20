import Image from "next/image";

export default function Footer() {
    return (
        <footer
            className="w-full py-6 text-white"
            style={{ backgroundColor: "#150D06" }}
        >
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between gap-12 mb-6">
                    <div className="flex-1 flex flex-col max-w-md">
                        <div className="mb-4">
                            <span className="text-2xl font-bold font-['Poppins'] tracking-wide">
                                <span style={{ color: "#FF7700" }}>Tobacco</span>
                                <span style={{ color: "#FFC100" }}>World</span>
                            </span>
                        </div>
                        <p className="text-sm font-light mb-4" style={{ color: "#FFECB3" }}>
                            Discover genuine Nepalese tobacco items that aren't found anywhere
                            else. Experience unique flavors that capture the spirit of Nepal's
                            cultural legacy.
                        </p>
                        <div className="flex space-x-3">
                            {["facebook", "instagram", "twitter"].map((platform) => (
                                <a
                                    key={platform}
                                    href="#"
                                    className="w-8 h-8 bg-amber-800/60 rounded flex items-center justify-center hover:bg-amber-700/70 transition-colors"
                                >
                                    <Image
                                        src={`/images/${platform}.png`}
                                        alt={platform}
                                        width={16}
                                        height={16}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-16">
                        <div>
                            <h3
                                className="text-lg font-bold mb-3"
                                style={{ color: "#FF7700" }}
                            >
                                Quick Links
                            </h3>
                            <ul className="space-y-2 text-sm" style={{ color: "#C28957" }}>
                                {[
                                    "Home",
                                    "Products",
                                    "About Us",
                                    "Gallery",
                                    "Export",
                                    "Contact Us",
                                ].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="hover:text-yellow-300">
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3
                                className="text-lg font-bold mb-3"
                                style={{ color: "#FF7700" }}
                            >
                                Export
                            </h3>
                            <ul className="space-y-2 text-sm" style={{ color: "#C28957" }}>
                                <li>
                                    <a href="#" className="hover:text-yellow-300">
                                        Export Process
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-yellow-300">
                                        Documentation
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-yellow-300">
                                        Certifications
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3
                                className="text-lg font-bold mb-3"
                                style={{ color: "#FF7700" }}
                            >
                                Legal
                            </h3>
                            <ul className="space-y-2 text-sm" style={{ color: "#C28957" }}>
                                <li>
                                    <a href="#" className="hover:text-yellow-300">
                                        Terms & Conditions
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-yellow-300">
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-yellow-300">
                                        Age Restriction
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div
                    className="rounded-lg p-3 mb-6"
                    style={{ backgroundColor: "#522D0C" }}
                >
                    <p className="text-white text-base font-semibold text-center">
                        Warning: These products contain Nicotine. Nicotine is an addictive
                        chemical.
                    </p>
                </div>

                <div className="border-t border-gray-800 pt-4">
                    <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white">
                        <div className="mb-2 md:mb-0">
                            © 2025 UchhaHimal Product Nepal. All rights reserved.
                        </div>
                        <div className="flex space-x-4 mb-2 md:mb-0">
                            <a href="#" className="hover:text-yellow-400">
                                Privacy Policy
                            </a>
                            <a href="#" className="hover:text-yellow-400">
                                Terms of Service
                            </a>
                            <a href="#" className="hover:text-yellow-400">
                                User Agreement
                            </a>
                        </div>
                        <div>Powered By: LeafletDigitalSolutions</div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
