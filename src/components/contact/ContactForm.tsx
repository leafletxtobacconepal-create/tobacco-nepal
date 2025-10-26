import React from 'react'

const ContactForm = () => {
    return (
        <>
            <div className='bg-black p-4 sm:p-8 md:p-12 lg:p-20'>

                <div className='mx-auto flex flex-col lg:flex-row text-white justify-between p-4 gap-5 max-w-[1600px]'>
                    <div className='flex-1 lg:flex-2 w-full lg:w-auto'>
                        <p className='text-[rgba(190,107,34,1)] font-bold text-2xl sm:text-3xl mb-4'>Send us a message</p>
                        <p className='text-[rgba(194,137,87,1)] text-sm sm:text-base '>Fill out the form below and our team will get back to you within 24 hours.</p>
                        <form className="w-full max-w-[35rem] space-y-4 mt-6">
                            {/* Full Name */}
                            <div className='space-y-1'>
                                <label htmlFor="fullName" className="block text-[11px] sm:text-[13px] text-white">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    className="w-full border-none text-[14px] sm:text-[15px] rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-0"
                                    placeholder="Enter your full name"
                                    required
                                />

                            </div>

                            {/* Email */}
                            <div className='space-y-1'>
                                <label htmlFor="email" className="block text-[11px] sm:text-[13px] text-white">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="w-full border-none text-[14px] sm:text-[15px] rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-0" placeholder="Enter your email"
                                    required
                                />
                            </div>

                            {/* Subject */}
                            <div className='space-y-1'>
                                <label htmlFor="subject" className="block text-[11px] sm:text-[13px] text-white">
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    className="w-full border-none text-[14px] sm:text-[15px] rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-0"
                                    placeholder="Subject"
                                    required
                                />
                            </div>

                            {/* Message */}
                            <div className='space-y-1' >
                                <label htmlFor="message" className="block text-[11px] sm:text-[13px] text-white">
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className="w-full border-none text-[14px] sm:text-[15px] rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-0 h-24 sm:h-32"
                                    placeholder="Write your message"
                                    required
                                ></textarea>
                            </div>

                            {/* Checkbox */}
                            <div className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    id="agree"
                                    name="agree"
                                    className="mt-1"
                                    required
                                />
                                <label htmlFor="agree" className="block text-[11px] sm:text-[13px] text-white leading-relaxed">
                                    I confirm that I am of legal age to purchase tobacco products in my country.
                                </label>
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                className="bg-yellow-400 px-4 sm:px-6 py-2 rounded font-semibold w-full sm:w-auto text-sm sm:text-base"
                            >
                                Inquire Now
                            </button>
                        </form>
                    </div>
                    <div className='flex-1 w-full lg:w-auto'>
                        <h1 className='text-2xl sm:text-3xl text-[rgba(190,107,34,1)] font-bold mb-4'>Contact Information</h1>
                        <div className='space-y-5 sm:space-y-7'>
                            <div className='space-y-3 sm:space-y-4'>
                                <h3 className='text-[rgba(194,137,87,1)] text-xs sm:text-sm'>Our address</h3>
                                <p className='text-xs sm:text-sm '>123 Himalayan Way, Kathmandu, Nepal</p>
                            </div>
                            <div className='space-y-3 sm:space-y-4'>
                                <h3 className='text-[rgba(194,137,87,1)] text-xs sm:text-sm'>Email us</h3>
                                <p className='text-xs sm:text-sm '>info@tobacconepal.com</p>
                                {/* <p className='text-xs sm:text-sm '>export@himalayantobacco.com</p> */}
                            </div>
                            <div className='space-y-3 sm:space-y-4'>
                                <h3 className='text-[rgba(194,137,87,1)] text-xs sm:text-sm'>Call us</h3>
                                <p className='text-xs sm:text-sm '>9801800741</p>
                                {/* <p className='text-xs sm:text-sm '>+977 9876 543210</p> */}
                            </div>
                            <div className='space-y-3 sm:space-y-4'>
                                <h3 className='text-[rgba(194,137,87,1)] text-xs sm:text-sm'>Business Hours</h3>
                                <p className='text-xs sm:text-sm '>Monday - Friday: 9:00 AM - 5:00 PM</p>
                                <p className='text-xs sm:text-sm '>Saturday: 10:00 AM - 2:00 PM</p>
                                <p className='text-xs sm:text-sm '>Sunday: Closed</p>
                            </div>
                            <div className='space-y-3 sm:space-y-4'>
                                <h3 className='text-[rgba(194,137,87,1)] text-xs sm:text-sm'>Follow us</h3>
                                <div className='flex gap-2 flex-wrap'>
                                    <svg className="w-7 h-7 sm:w-9 sm:h-9" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z" fill="#EAB308" />
                                        <path d="M28 20C28.0003 18.4711 27.5625 16.9741 26.7385 15.6863C25.9144 14.3985 24.7385 13.3738 23.3501 12.7335C21.9617 12.0933 20.4189 11.8643 18.9044 12.0737C17.3899 12.283 15.9671 12.922 14.8045 13.915C13.6419 14.9079 12.7882 16.2132 12.3444 17.6763C11.9006 19.1394 11.8854 20.699 12.3005 22.1705C12.7157 23.642 13.5438 24.9637 14.6868 25.9791C15.8298 26.9945 17.2399 27.6611 18.75 27.9V22.31H16.5V20H18.75V18.33C18.75 16.11 20.07 14.88 22.1 14.88C23.07 14.88 24.08 15.05 24.08 15.05V17.23H22.96C21.86 17.23 21.52 17.91 21.52 18.61V20H23.97L23.58 22.3H21.52V27.89C23.3502 27.5359 24.9992 26.5537 26.1823 25.1132C27.3654 23.6726 28.0083 21.8641 28 20Z" fill="white" />
                                    </svg>
                                    {/* <svg className="w-7 h-7 sm:w-9 sm:h-9" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z" fill="#EAB308" />
                                        <path d="M28 15.5C27.3644 15.7816 26.6903 15.967 26 16.05C26.7101 15.6152 27.2419 14.9415 27.5 14.15C26.82 14.5557 26.0761 14.8431 25.3 15C24.7776 14.4157 24.0742 14.0237 23.3025 13.8867C22.5308 13.7498 21.7354 13.8758 21.0439 14.2447C20.3523 14.6135 19.8045 15.2038 19.4884 15.9209C19.1722 16.6381 19.1059 17.4406 19.3 18.2C17.8911 18.1329 16.5123 17.7686 15.2542 17.1309C13.996 16.4933 12.887 15.5966 12 14.5C11.545 15.2748 11.4054 16.195 11.6102 17.0699C11.8149 17.9449 12.3484 18.7075 13.1 19.2C12.5391 19.1837 11.9904 19.0328 11.5 18.76V18.8C11.4975 19.6085 11.7751 20.393 12.2855 21.0201C12.796 21.6472 13.5078 22.0782 14.3 22.24C13.7785 22.3833 13.2308 22.4039 12.7 22.3C12.9249 23.0004 13.3648 23.6122 13.9572 24.0484C14.5496 24.4847 15.2644 24.7231 16 24.73C14.89 25.7321 13.4882 26.3524 12 26.5C13.5456 27.4947 15.3354 28.0442 17.1729 28.0882C19.0104 28.1322 20.8244 27.6689 22.4158 26.7492C24.0072 25.8295 25.3143 24.489 26.1936 22.8749C27.0728 21.2609 27.4903 19.4357 27.4 17.6C27.4 17.45 27.4 17.3 27.38 17.16C28.0062 16.6978 28.5533 16.1372 29 15.5H28Z" fill="white" />
                                    </svg> */}

                                    {/* <svg className="w-7 h-7 sm:w-9 sm:h-9" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z" fill="#EAB308" />
                                        <path d="M24 12H16C13.7909 12 12 13.7909 12 16V24C12 26.2091 13.7909 28 16 28H24C26.2091 28 28 26.2091 28 24V16C28 13.7909 26.2091 12 24 12Z" fill="white" />
                                        <path d="M20 23.5C21.933 23.5 23.5 21.933 23.5 20C23.5 18.067 21.933 16.5 20 16.5C18.067 16.5 16.5 18.067 16.5 20C16.5 21.933 18.067 23.5 20 23.5Z" stroke="#EAB308" strokeWidth="1.5" />
                                        <path d="M24.5 16.5C25.0523 16.5 25.5 16.0523 25.5 15.5C25.5 14.9477 25.0523 14.5 24.5 14.5C23.9477 14.5 23.5 14.9477 23.5 15.5C23.5 16.0523 23.9477 16.5 24.5 16.5Z" fill="#EAB308" />
                                    </svg> */}

                                    <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_592_5407)">
                                            <path d="M34.1709 5.82009C32.3278 3.96831 30.1327 2.50003 27.7136 1.50083C25.2945 0.501624 22.6997 -0.00852631 20.0804 0.00010779C9.10553 0.00010779 0.160804 8.90008 0.160804 19.8201C0.160804 23.32 1.08543 26.72 2.81407 29.72L0 40L10.5528 37.24C13.4673 38.82 16.7437 39.66 20.0804 39.66C31.0553 39.66 40 30.76 40 19.8401C40 14.5401 37.9296 9.56008 34.1709 5.82009ZM20.0804 36.3C17.1055 36.3 14.191 35.5 11.6382 34L11.0352 33.64L4.76382 35.28L6.43216 29.2L6.03015 28.58C4.37698 25.9542 3.49935 22.9186 3.49749 19.8201C3.49749 10.7401 10.9347 3.3401 20.0603 3.3401C24.4824 3.3401 28.6432 5.06009 31.7588 8.18009C33.3017 9.70781 34.5245 11.5252 35.356 13.5267C36.1876 15.5283 36.6115 17.6742 36.603 19.8401C36.6432 28.92 29.206 36.3 20.0804 36.3ZM29.1658 23.98C28.6633 23.74 26.2111 22.54 25.7688 22.36C25.3065 22.2 24.9849 22.12 24.6432 22.6C24.3015 23.1 23.3568 24.22 23.0754 24.54C22.794 24.88 22.4925 24.92 21.9899 24.66C21.4874 24.42 19.8794 23.88 17.9899 22.2C16.5025 20.8801 15.5176 19.2601 15.2161 18.7601C14.9347 18.2601 15.1759 18.0001 15.4372 17.7401C15.6583 17.5201 15.9397 17.1601 16.1809 16.8801C16.4221 16.6001 16.5226 16.3801 16.6834 16.0601C16.8442 15.7201 16.7638 15.4401 16.6432 15.2001C16.5226 14.9601 15.5176 12.5201 15.1156 11.5201C14.7136 10.5601 14.2915 10.6801 13.9899 10.6601H13.0251C12.6834 10.6601 12.1608 10.7801 11.6985 11.2801C11.2563 11.7801 9.96985 12.9801 9.96985 15.4201C9.96985 17.8601 11.7588 20.2201 12 20.5401C12.2412 20.8801 15.5176 25.88 20.5025 28.02C21.6884 28.54 22.6131 28.84 23.3367 29.06C24.5226 29.44 25.608 29.38 26.4724 29.26C27.4372 29.12 29.4271 28.06 29.8291 26.9C30.2513 25.74 30.2513 24.76 30.1106 24.54C29.9699 24.32 29.6683 24.22 29.1658 23.98Z" fill="#EAB308" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_592_5407">
                                                <rect width="40" height="40" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ContactForm