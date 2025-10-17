import Image from 'next/image'
import React from 'react'

const HeroSection = () => {
    return (
        <>
            <div className="h-[25rem]  relative">
                <Image
                    src="/images/contact.png"
                    alt="Contact us page hero section image"
                    fill
                    priority
                    style={{ objectFit: 'cover' }}
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black opacity-70 pointer-events-none"></div>

                <div className="absolute inset-0 flex items-center justify-center flex-col gap-5 text-center">
                    <h1 className="text-[rgba(233,149,78,1)] text-[2rem] sm:text-[4rem] font-bold z-10">
                        Contact us
                    </h1>
                    <p className='text-[rgba(194,137,87,1)] font-bold z-10 text-center text-[13px] sm:text-[18px] px-2 w-[90%] sm:w-[500px]'>Have questions about our products or export services? Our team is here to help and ready to assist you.</p>
                </div>
            </div>
        </>
    )
}
export default HeroSection
