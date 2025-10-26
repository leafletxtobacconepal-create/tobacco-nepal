"use client";

import Link from "next/link";

export default function LegalPage() {
    return (
        <section className="w-full min-h-screen bg-black text-white px-6 md:px-20 py-20">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <h1 className="text-4xl md:text-5xl font-bold text-[#DF954E] mb-6">
                    Legal Notice, Privacy & Compliance Policy
                </h1>
                <p className="text-[#F7E2A2] mb-8">Effective Date: 26/10/2025</p>

                <p className="text-[#EDEDED] mb-6">
                    Welcome to <span className="font-semibold">Uchha Himal Product Pvt. Ltd.</span>, a licensed manufacturer and exporter of tobacco products based in Sunsari, Nepal. By visiting or using this website, you acknowledge and agree to the terms, responsibilities, and disclaimers outlined below.
                </p>

                {/* Sections */}
                <div className="space-y-8 text-justify">

                    {/* Company Info */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Company Information</h2>
                        <p className="text-[#EDEDED] mb-2">
                            Uchha Himal Product Pvt. Ltd.<br />
                            Sunsari, Nepal<br />
                            Email: <Link href="mailto:info@tobacconepal.com" className="text-[#EAB308] hover:text-[#FACC15]">info@tobacconepal.com</Link>
                        </p>
                        <p className="text-[#EDEDED]">
                            We specialize in the manufacture and export of tobacco products including Gutkha, Surti, Khaini, Jarda, and Pan Masala.
                        </p>
                    </section>

                    {/* Age Restriction */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Age Restriction and User Eligibility</h2>
                        <p className="text-[#EDEDED]">
                            Our products and website content are intended strictly for adult users aged 18 years or older, or the minimum legal age required in the user’s country. By accessing this site, you confirm that you meet your jurisdiction’s age requirement for viewing or purchasing tobacco-related products.
                        </p>
                    </section>

                    {/* Health Disclaimer */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Health Disclaimer</h2>
                        <p className="text-[#EDEDED]">
                            Tobacco products contain nicotine, which is addictive and harmful to health. Prolonged or excessive use may cause cancer, heart disease, and other serious illnesses. Use responsibly, and consult local health regulations before consumption. Uchha Himal Product Pvt. Ltd. promotes responsible use and clear health warnings on all packaging and marketing materials.
                        </p>
                    </section>

                    {/* Export Compliance */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Export and Country-Specific Compliance</h2>
                        <ul className="list-disc list-inside text-[#EDEDED] space-y-1">
                            <li>Products are sold only for export to authorized distributors and wholesalers.</li>
                            <li>Importers are solely responsible for ensuring that local customs, excise, and tobacco-control laws are observed.</li>
                            <li>We do not ship directly to consumers in jurisdictions where the import or sale of tobacco is restricted or prohibited.</li>
                            <li>Packaging, health warnings, and ingredient disclosures are tailored to meet regional standards when applicable.</li>
                        </ul>
                    </section>

                    {/* Intellectual Property */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Intellectual Property Rights</h2>
                        <p className="text-[#EDEDED]">
                            All trademarks, brand names, product designs, and packaging displayed on this site — including <span className="font-semibold">RMD, Pan Parag, S.S. Parag, Shikar, Sir Gold, Hans, Sultan, Ratna Chhap</span> and others — are registered trademarks of Uchha Himal Product Pvt. Ltd. Unauthorized use, reproduction, distribution, or modification of any material, image, or logo is strictly prohibited.
                        </p>
                    </section>

                    {/* Data Privacy */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Data Privacy and Information Handling</h2>
                        <p className="text-[#EDEDED]">
                            We value your privacy. When you contact us through forms or email, we collect only essential business details such as name, email, and company information for the following purposes:
                        </p>
                        <ul className="list-disc list-inside text-[#EDEDED] space-y-1">
                            <li>Responding to export or partnership inquiries</li>
                            <li>Sending official quotations or documentation</li>
                            <li>Maintaining legitimate business correspondence</li>
                        </ul>
                        <p className="text-[#EDEDED] mt-2">
                            We do not sell, lease, or trade your information to third parties. Data is stored securely and retained only as long as necessary for business or legal requirements.
                        </p>
                    </section>

                    {/* Other Sections */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Cookies and Analytics</h2>
                        <p className="text-[#EDEDED]">
                            Our website may use cookies and analytics tools to improve functionality and monitor traffic. You can manage or disable cookies via your browser settings at any time.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Limitation of Liability</h2>
                        <p className="text-[#EDEDED]">
                            Uchha Himal Product Pvt. Ltd. shall not be liable for any health effects arising from use or misuse of its products, loss or damages resulting from inaccurate or outdated website information, or non-compliance with foreign import or distribution laws by third parties. Users and distributors agree to use this website and its information at their own risk and in accordance with applicable regulations.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Third-Party Links</h2>
                        <p className="text-[#EDEDED]">
                            Our website may contain links to external sites for reference or trade convenience. We are not responsible for the content, policies, or practices of these third-party websites.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Governing Law and Jurisdiction</h2>
                        <p className="text-[#EDEDED]">
                            This website, its content, and all related transactions are governed by the laws of Nepal. Any dispute shall fall under the exclusive jurisdiction of the courts of Sunsari, Nepal.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3"> Contact for Compliance or Data Requests</h2>
                        <p className="text-[#EDEDED]">
                            For questions regarding export policy, privacy matters, or documentation: <br />
                            <Link href="mailto:info@tobacconepal.com" className="text-[#EAB308] hover:text-[#FACC15]">info@tobacconepal.com</Link> <br />
                            Uchha Himal Product Pvt. Ltd., Sunsari, Nepal
                        </p>
                    </section>

                    {/* Disclaimer */}
                    <section>
                        <h2 className="text-2xl font-bold text-[#FACC15] mb-3">Disclaimer</h2>
                        <p className="text-[#EDEDED]">
                            All content on this website is provided for informational and business-to-business purposes only. Nothing herein constitutes medical, legal, or consumer advice. By continuing to use this site, you acknowledge that you have read, understood, and agreed to this Legal Notice and Compliance Policy.
                        </p>
                    </section>
                </div>
            </div>
        </section>
    );
}
