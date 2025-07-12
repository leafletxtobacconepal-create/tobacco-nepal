import Image from "next/image";

export default function OurStory() {
    return (
        <section className="w-full bg-black shadow-md py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-[#F8985F] text-5xl font-bold font-['Poppins'] leading-tight mb-8">
                            Our Story
                        </h2>
                        <p className="text-[#634E0C] text-xl font-semibold font-['Montserrat'] leading-7 mb-8">
                            Founded in 1985, Himalayan Tobacco has been cultivating and
                            processing premium tobacco in the pristine foothills of the
                            Himalayas for over three decades. Our journey began with a simple
                            mission: to produce the finest quality tobacco products while
                            preserving traditional farming methods.
                        </p>
                        <button className="bg-[#EAB308] text-white text-sm font-semibold font-['Poppins'] px-6 py-3 rounded-md shadow-lg hover:bg-yellow-600 transition-colors">
                            Learn Our Story
                        </button>
                    </div>
                    <div className="flex justify-center">
                        <div className="relative w-full max-w-[618px] h-[400px]">
                            <Image
                                src="/images/ourstory.png"
                                alt="Our Story"
                                fill
                                className="object-cover rounded-2xl shadow-[0px_4px_25px_1px_rgba(98,52,17,0.75)]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
