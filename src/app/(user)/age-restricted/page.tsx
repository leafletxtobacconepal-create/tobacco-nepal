"use client";

import Link from "next/link";

export default function AgeRestrictedPage() {
  return (
    <section className="w-full min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl mx-auto text-center">
        {/* Icon */}
        <div className="text-6xl mb-6">🚫</div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-[#DF954E] mb-4">
          Access Restricted
        </h1>
        <p className="text-[#FACC15] text-lg mb-8">
          You must be 21 years or older to access this website.
        </p>

        {/* Why restricted */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-left mb-8 space-y-4">
          <h2 className="text-xl font-bold text-[#FACC15]">Why Am I Restricted?</h2>
          <p className="text-[#EDEDED]">
            This website is operated by{" "}
            <span className="font-semibold text-white">Uchha Himal Product Pvt. Ltd.</span>,
            a licensed manufacturer and exporter of tobacco products. Under Nepalese law and
            international tobacco-control regulations, content related to tobacco products is
            strictly intended for adults aged 21 years or older.
          </p>
          <p className="text-[#EDEDED]">
            By indicating that you do not meet the minimum age requirement, you are not permitted
            to browse or interact with this site&apos;s product content.
          </p>
        </div>

        {/* Health Notice */}
        <div className="bg-gray-900 border border-yellow-700 rounded-lg p-6 text-left mb-8 space-y-3">
          <h2 className="text-xl font-bold text-[#FACC15]">Health & Harm Reduction Notice</h2>
          <p className="text-[#EDEDED]">
            Tobacco products contain nicotine, which is highly addictive and harmful to health.
            Even for adults, responsible use and awareness of risks is strongly encouraged:
          </p>
          <ul className="list-disc list-inside text-[#EDEDED] space-y-1">
            <li>Tobacco use can cause cancer, heart disease, and lung disorders.</li>
            <li>Nicotine addiction can develop quickly, even with occasional use.</li>
            <li>If you or someone you know needs support, contact a local health helpline.</li>
          </ul>
        </div>

        {/* Links */}
        <div className="space-y-3">
          <p className="text-gray-500 text-xs mt-4">
            © Uchha Himal Product Pvt. Ltd. · Sunsari, Nepal ·{" "}
            <Link href="mailto:info@tobacconepal.com" className="hover:text-[#FACC15]">
              info@tobacconepal.com
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
