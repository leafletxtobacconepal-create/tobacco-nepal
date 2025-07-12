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

                <div className="absolute inset-0 flex items-center justify-center flex-col gap-5">
                    <h1 className="text-[rgba(233,149,78,1)] text-5xl font-bold z-10">
                        Contact us
                    </h1>
                    <p className='text-[rgba(194,137,87,1)] font-bold z-10'>Have questions about our products or export services? Our team is here to help </p>
                    <p className='text-[rgba(194,137,87,1)] font-bold z-10'> and ready to assist you.</p>
                </div>
            </div>
        </>
    )
}
export default HeroSection
