"use client"

import React, { useState } from "react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa6";
import { toast, ToastContainer } from "react-toastify";

const ContactForm = () => {

	const [isSending, setIsSending] = useState(false);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const form = e.currentTarget;
		if (!form) return;

		const formData = new FormData(e.currentTarget);
		const payload = {
			fullName: formData.get("fullName"),
			email: formData.get("email"),
			subject: formData.get("subject"),
			message: formData.get("message"),
		};

		console.log("Sending payload:", payload);
		setIsSending(true);

		try {
			const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contacts`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});

			console.log("Response status:", res.status);

			let data;
			try {
				data = await res.json();
			} catch (jsonErr) {
				console.error("Failed to parse JSON response:", jsonErr);
				toast.error("Failed to send message (invalid response)", { autoClose: 4000 });
				setIsSending(false);
				return;
			}

			console.log("Response data:", data);

			if (res.ok && data.success) {
				toast.success(data.message || "Message sent successfully!", { autoClose: 4000 });
				setIsSending(false)
				form.reset();
			} else {
				toast.error(data.msg || data.error || "Failed to send message", { autoClose: 4000 });
			}
		} catch (err) {
			console.error("Fetch error:", err);
			toast.error("Failed to send message (network error)", { autoClose: 4000 });
			setIsSending(false);
		}
	};

	return (
		<>
			<div className="bg-black p-4 sm:p-8 md:p-12 lg:p-20">
				<div className="mx-auto flex flex-col lg:flex-row text-white justify-between gap-12 max-w-[1600px]">
					{/* Form Section */}
					<div className="flex-1 lg:flex-2 w-full shadow-md shadow-white/20 lg:shadow-none p-6 sm:p-8 lg:p-10 rounded-lg bg-[rgba(20,20,20,1)] lg:bg-transparent">
						<p className="text-[rgba(190,107,34,1)] font-bold text-2xl sm:text-3xl mb-1">
							Send us a message
						</p>
						<p className="text-zinc-500 text-sm sm:text-base">
							Fill out the form below and our team will get back to you within 24 hours.
						</p>

						<form
							onSubmit={handleSubmit}
							className="w-full max-w-[45rem] flex flex-col space-y-8 mt-8"
						>
							{/* Full Name */}
							<div className="space-y-1">
								<label htmlFor="fullName" className="block text-md sm:text-xl text-[rgba(194,137,87,1)]">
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
								<label htmlFor="email" className="block text-md sm:text-xl text-[rgba(194,137,87,1)]">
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
								<label htmlFor="subject" className="block text-md sm:text-xl text-[rgba(194,137,87,1)]">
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
								<label htmlFor="message" className="block text-md sm:text-xl text-[rgba(194,137,87,1)]">
									Message *
								</label>
								<textarea
									id="message"
									name="message"
									className="w-full border-none text-[14px] sm:text-[17px] text-slate-200 rounded px-3 sm:px-4 py-2 bg-[rgba(40,40,40,1)] focus:outline-none focus:ring-2 focus:ring-[rgba(194,137,87,1)] h-24 sm:h-32"
									placeholder="Write your message"
									required
								/>
							</div>

							{/* Checkbox */}
							<div className="flex items-center gap-2">
								<input
									type="checkbox"
									id="agree"
									name="agree"
									className="w-4 h-4 accent-[rgba(194,137,87,1)]"
									required
								/>
								<label htmlFor="agree" className="block text-sm sm:text-md text-slate-200 leading-relaxed">
									I confirm that I am an authorised person/company to purchase tobacco products in my country.
								</label>
							</div>

							{/* Submit Button */}
							<button
								type="submit"
								className="bg-[#eab308] text-black px-4 sm:px-6 py-2 rounded font-semibold w-full sm:w-auto text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
								disabled={isSending} 
							>
								{isSending ? (
									<>
										<svg
											className="animate-spin h-5 w-5 text-black"
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
										>
											<circle
												className="opacity-25"
												cx="12"
												cy="12"
												r="10"
												stroke="currentColor"
												strokeWidth="4"
											></circle>
											<path
												className="opacity-75"
												fill="currentColor"
												d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"
											></path>
										</svg>
										Sending...
									</>
								) : (
									"Inquire Now"
								)}
							</button>
						</form>
					</div>

					{/* Contact Info Section */}
					<div className="flex-1 w-full shadow-md shadow-white/20 p-6 sm:p-8 lg:p-10 rounded-lg bg-[rgba(20,20,20,1)]">
						<h1 className="text-2xl sm:text-3xl text-[rgba(190,107,34,1)] font-bold mb-4">Contact Information</h1>

						<div className="space-y-5 sm:space-y-7">
							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">Our address</h3>
								<p className="text-sm sm:text-lg">Laukahi 56713, Sunsari District, Nepal</p>
							</div>

							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">Email us</h3>
								<p className="text-sm sm:text-lg">info@tobacconepal.com</p>
							</div>

							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">Call us</h3>
								<p className="text-sm sm:text-lg">+977 985-1134083</p>
							</div>


							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">Business Hours</h3>
								<p className="text-md sm:text-lg">Monday - Friday: 9:00 AM - 5:00 PM</p>
								<p className="text-md sm:text-lg">Saturday, Sunday : Closed</p>
							</div>

							<div className="space-y-3 sm:space-y-4">
								<h3 className="text-[rgba(194,137,87,1)] text-md sm:text-xl">Follow us</h3>
								<div className="flex gap-6 flex-wrap">
									<a href="https://facebook.com/" target="_blank" rel="noopener noreferrer">
										<FaFacebook className="size-10 text-amber-700/90" />
									</a>
									<a href={`https://wa.me/9851134083`} target="_blank" rel="noopener noreferrer">
										<FaWhatsapp className="size-10 text-amber-700/90" />
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Tailwind-styled Toast Container */}
			<ToastContainer
				newestOnTop
				closeButton={false}
				toastClassName="bg-yellow-400 text-black px-4 py-2 rounded shadow-md min-w-[200px] max-w-[300px] font-medium animate-slide-in"
				className="fixed top-4 right-4 flex flex-col gap-2 z-50"
			/>
		</>
	);
};

export default ContactForm;
