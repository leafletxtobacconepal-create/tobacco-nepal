import React from "react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa6";

const ContactForm = () => {
	return (
		<>
			<div className="bg-black p-4 sm:p-8 md:p-12 lg:p-20">
				<div className="mx-auto flex flex-col lg:flex-row text-white justify-between gap-12  max-w-[1600px]">
					<div className="flex-1 lg:flex-2 w-full shadow-md shadow-white/20 lg:shadow-none p-6 sm:p-8 lg:p-10 rounded-lg bg-[rgba(20,20,20,1)] lg:bg-transparent">
						<p className="text-[rgba(190,107,34,1)] font-bold text-2xl sm:text-3xl mb-1">
							Send us a message
						</p>
						<p className="text-zinc-500 text-sm sm:text-base">
							Fill out the form below and our team will get back to you within
							24 hours.
						</p>
						<form className="w-full max-w-[45rem] flex flex-col space-y-8 mt-8">
							{/* Full Name */}
							<div className="space-y-1">
								<label
									htmlFor="fullName"
									className="block text-md sm:text-xl text-[rgba(194,137,87,1)]"
								>
									Full Name *
								</label>
								<input
									type="text"
									id="fullName"
									name="fullName"
									className="w-full border-none text-[14px] sm:text-[17px] text-slate-200 rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-2 focus:ring-[rgba(194,137,87,1)]"
									placeholder="Enter your full name"
									required
								/>
							</div>

							{/* Email */}
							<div className="space-y-1">
								<label
									htmlFor="email"
									className="block text-md sm:text-xl text-[rgba(194,137,87,1)]"
								>
									Email *
								</label>
								<input
									type="email"
									id="email"
									name="email"
									className="w-full border-none text-[14px] sm:text-[17px] text-slate-200 rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-2 focus:ring-[rgba(194,137,87,1)]"
									placeholder="Enter your email"
									required
								/>
							</div>

							{/* Subject */}
							<div className="space-y-1">
								<label
									htmlFor="subject"
									className="block text-md sm:text-xl text-[rgba(194,137,87,1)]"
								>
									Subject *
								</label>
								<input
									type="text"
									id="subject"
									name="subject"
									className="w-full border-none text-[14px] sm:text-[17px] text-slate-200 rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-2 focus:ring-[rgba(194,137,87,1)]"
									placeholder="Subject"
									required
								/>
							</div>

							{/* Message */}
							<div className="space-y-1">
								<label
									htmlFor="message"
									className="block text-md sm:text-xl text-[rgba(194,137,87,1)]"
								>
									Message *
								</label>
								<textarea
									id="message"
									name="message"
									className="w-full border-none text-[14px] sm:text-[17px] text-slate-200 rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-2 focus:ring-[rgba(194,137,87,1)] h-24 sm:h-32"
									placeholder="Write your message"
									required
								></textarea>
							</div>

							{/* Checkbox */}
							<div className="flex items-center gap-2">
								<input
									type="checkbox"
									id="agree"
									name="agree"
									className="w-4 h-4 accent-[rgba(194,137,87,1)] "
									required
								/>
								<label
									htmlFor="agree"
									className="block text-sm sm:text-md text-slate-200 leading-relaxed"
								>
									I confirm that I am an authorised person/company to purchase tobacco products
									in my country.
								</label>
							</div>

							{/* Button */}
							<button
								type="submit"
								className="bg-[#eab308] text-black px-4 sm:px-6 py-2 rounded font-semibold w-full sm:w-auto text-sm sm:text-base"
							>
								Inquire Now
							</button>
						</form>
					</div>
					<div className="flex-1 w-full shadow-md shadow-white/20 p-6 sm:p-8 lg:p-10 rounded-lg bg-[rgba(20,20,20,1)]">
						<h1 className="text-2xl sm:text-3xl text-[rgba(190,107,34,1)] font-bold mb-4">
							Contact Information
						</h1>
						<div className="space-y-5 sm:space-y-7">
							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">
									Our address
								</h3>
								<p className="text-sm sm:text-lg ">
									Laukahi 56713, Sunsari District, Nepal
								</p>
							</div>
							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">
									Email us
								</h3>
								<p className="text-sm sm:text-lg">info@tobacconepal.com</p>
								{/* <p className='text-xs sm:text-sm '>export@himalayantobacco.com</p> */}
							</div>
							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">
									Call us
								</h3>
								<p className="text-sm sm:text-lg">+977-9801800741</p>
								{/* <p className='text-xs sm:text-sm '>+977 9876 543210</p> */}
							</div>
							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">
									Business Hours
								</h3>
								<p className="text-md sm:text-lg ">
									Monday - Friday: 9:00 AM - 5:00 PM
								</p>
								<p className="text-md sm:text-lg ">
									Saturday, Sunday : Closed
								</p>
								{/* <p className="text-md sm:text-lg ">Sunday: Closed</p>L */}
							</div>
							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">
									Follow us
								</h3>
								<div className="flex gap-6 flex-wrap">
									<a
										href="https://facebook.com/"
										target="_blank"
										rel="noopener noreferrer"
										className=""
									>
										<FaFacebook className="size-10 text-amber-700/90" />
									</a>
									<a
										href="https://wa.me/9779810298283"
										target="_blank"
										rel="noopener noreferrer"
										className=""
									>
										<FaWhatsapp className="size-10 text-amber-700/90" />
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};
export default ContactForm;
