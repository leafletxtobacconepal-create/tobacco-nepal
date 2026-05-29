// import Link from "next/link";
// import Image from "next/image";
// import {
// 	ImageItem,
// 	Product,
// 	HeroSection,
// 	// GlobalReach,
// 	VideoItem,
// } from "../../../../types";
// import GetInTouch from "../../../components/homepage/GetInTouch";

// import OurStory from "../../../components/homepage/OurStory";
// // import GlobalReachStats from "@/components/homepage/GlobalReach";
// import FeaturedProductsSlider from "@/components/homepage/Featured";

// // fetch featured product
// async function fetchProducts(): Promise<Product[]> {
// 	try {
// 		const response = await fetch(
// 			`${process.env.NEXT_PUBLIC_API_URL}/api/product/home/featured`,
// 			{
// 				method: "GET",
// 				headers: {
// 					"Content-Type": "application/json",
// 				},
// 				next: { revalidate: 60 },
// 			}
// 		);

// 		if (!response.ok) {
// 			throw new Error("Failed to fetch products");
// 		}

// 		const data: { product: Product[] } = await response.json();

// 		return data.product.map((item) => ({
// 			_id: String(item._id),
// 			name: item.name || "Untitled Product",
// 			description: item.description || "No description available",
// 			images: item.images || [],
// 			alt: item.name || `Image of ${item.name || "product"}`,
// 			isFeatured: item.isFeatured || false,
// 			category: item.category || "Unknown",
// 			createdAt: item.createdAt || undefined,
// 		}));
// 	} catch (error) {
// 		console.error("Fetch products error:", error);
// 		return [];
// 	}
// }

// // fetch featured image gallery
// async function fetchImages(): Promise<ImageItem[]> {
// 	try {
// 		const response = await fetch(
// 			`${process.env.NEXT_PUBLIC_API_URL}/api/image-gallery/home/featured`,
// 			{
// 				headers: {
// 					accept: "application/json",
// 				},
// 				next: { revalidate: 60 },
// 			}
// 		);

// 		if (!response.ok) {
// 			throw new Error(`HTTP error! status: ${response.status}`);
// 		}

// 		const data: { success: boolean; data: ImageItem[] } = await response.json();
// 		if (data.success) {
// 			return data.data.slice(0, 3);
// 		}
// 		return [];
// 	} catch (error) {
// 		console.error("Fetch images error:", error);
// 		return [];
// 	}
// }

// // fetch featured video gallery
// async function fetchVideos(): Promise<VideoItem[]> {
// 	try {
// 		const response = await fetch(
// 			`${process.env.NEXT_PUBLIC_API_URL}/api/video/home/featured`,
// 			{
// 				method: "GET",
// 				headers: {
// 					"Content-Type": "application/json",
// 					accept: "application/json",
// 				},
// 				next: { revalidate: 60 },
// 			}
// 		);

// 		if (!response.ok) {
// 			throw new Error(`HTTP error! status: ${response.status}`);
// 		}

// 		const data: { success: boolean; data: VideoItem[] } = await response.json();
// 		if (data.success) {
// 			return data.data.slice(0, 3); // Limit to 3 featured videos
// 		}
// 		return [];
// 	} catch (error) {
// 		console.error("Fetch videos error:", error);
// 		return [];
// 	}
// }



// // fetch hero section
// async function fetchHeroSection(): Promise<HeroSection | null> {
// 	try {
// 		const response = await fetch(
// 			`${process.env.NEXT_PUBLIC_API_URL}/api/hero/section`,
// 			{
// 				method: "GET",
// 				headers: { "Content-Type": "application/json" },
// 				next: { revalidate: 60 },
// 			}
// 		);

// 		if (!response.ok) {
// 			throw new Error(`Failed to fetch hero section: ${response.status}`);
// 		}

// 		const data = await response.json();
// 		if (!data.data || typeof data.data !== "object") {
// 			return null;
// 		}

// 		const hero = data.data;
// 		return {
// 			title: hero.title,
// 			subtitle: hero.subtitle,
// 			imageUrl: hero.image?.secureUrl || null,
// 		};
// 	} catch (error) {
// 		console.error("Fetch hero section error:", error);
// 		return null;
// 	}
// }

// export default async function HomePage() {
// 	const [products, images,  heroData, videos] = await Promise.all([
// 		fetchProducts(),
// 		fetchImages(),
// 		// fetchStats(),
// 		fetchHeroSection(),
// 		fetchVideos(),
// 	]);

// 	return (
// 		<div className="min-h-screen bg-black text-white">
// 			{/* Hero Section */}
// 			<section className="relative  mx-auto h-[100vh] bg-stone-950 shadow-md overflow-hidden">
// 				{heroData?.imageUrl && (
// 					<div
// 						className="absolute inset-0 bg-cover bg-center z-0"
// 						style={{
// 							backgroundImage: `url(${heroData.imageUrl})`,
// 							opacity: 0.2,
// 							filter: "blur(7px)",
// 							objectFit: "cover",
// 							objectPosition: "center",
// 						}}
// 					/>
// 				)}

// 				{/* Centered Inner Div */}
// 				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-center px-4 w-[90%]">
// 					{heroData ? (
// 						<>
// 							<h1 className="text-[#DF954E] text-[2.5rem] sm:text-[4rem]  font-bold  leading-tight mb-4">
// 								{heroData.title}
// 							</h1>
// 							<p className="text-[#F7E2A2] text-[1rem] sm:text-2xl font-medium font-['Poppins'] leading-7 mb-12 max-w-3xl mx-auto">
// 								{heroData.subtitle}
// 							</p>
// 						</>
// 					) : (
// 						<div className="text-center py-32 text-red-500">
// 							Error: Failed to load hero section
// 						</div>
// 					)}
// 					<div className="flex justify-center space-x-4 p-4">
// 						<button className="bg-[#eab308] text-black cursor-pointer hover:bg-amber-300 text-[13px] sm:text-[18px] font-bold text-shadow-2xs font-['Poppins'] px-4 py-2 sm:px-6 sm:py-2 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
// 							<Link href="/product">View Products</Link>
// 						</button>
// 						<button className="bg-black hover:bg-slate-950 text-white cursor-pointer font-bold sm:text-[18px] font-['Poppins'] px-4 py-2 sm:px-6 sm:py-2 rounded-lg border shadow-[0_4px_6px_rgba(0,0,0,0.3)]  transition-colors">
// 							Learn More
// 						</button>
// 					</div>
// 				</div>
// 			</section>

// 			{/* Featured Products Section */}
// 			<section className="w-full bg-black shadow-md py-16">
// 				<div className="max-w-[1600px] mx-auto px-4 md:px-12 text-center">
// 					<h2 className="text-[#EAB308] text-5xl font-bold font-['Poppins'] leading-tight mb-6">
// 						Our Featured Products
// 					</h2>
// 					<p className="text-[#D2863C] text-lg font-medium  leading-7 max-w-4xl mx-auto mb-8">
// 						Experience rich, smooth tobacco made using time-honored methods and
// 						sustainable practices.
// 					</p>
// 					{products.length > 0 ? (
// 						<FeaturedProductsSlider products={products} />
// 					) : (
// 						<div className="text-center py-16 text-red-500">
// 							Error: Failed to fetch products
// 						</div>
// 					)}
// 					<div className="mt-8">
// 						<button className="bg-[#eab308] text-black cursor-pointer hover:bg-amber-300 sm:text-[18px] font-bold text-shadow-2xs font-['Poppins'] px-4 py-2 sm:px-6 sm:py-2 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
// 							<Link href="/product"> View Products</Link>
// 						</button>
// 					</div>
// 				</div>
// 			</section>

// 			<OurStory />

// 			{/* Global Reach Section */}
// 			{/* <section className="w-full bg-black shadow-md py-16">
// 				<div className="max-w-[1600px] mx-auto px-4">
// 					<div className="text-center mb-12">
// 						<h2 className="text-[#DA8942] text-5xl font-bold leading-tight mb-6">
// 							Our Global Reach
// 						</h2>
// 						<p className="text-[#EAB308] text-lg font-medium leading-7 max-w-4xl mx-auto">
// 							We provide comprehensive tobacco export services to distributors
// 							and businesses worldwide, ensuring quality products reach global
// 							markets. 
// 						</p>
// 					</div>

// 					{stats ? (
// 						<GlobalReachStats stats={stats} />
// 					) : (
// 						<div
// 							className="text-center py-16 text-red-500"
// 							role="alert"
// 						>
// 							Error: Failed to fetch stats
// 						</div>
// 					)}

// 					<div className="text-center">
// 						<button className="bg-[#eab308] text-black cursor-pointer hover:bg-amber-300 sm:text-[18px] font-bold text-shadow-2xs font-['Poppins'] px-4 py-2 sm:px-6 sm:py-2 rounded-lg shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
// 							<Link href="/product">View Products</Link>
// 						</button>
// 					</div>
// 				</div>
// 			</section> */}

// 			{/* Gallery Section */}
// 			<section className="w-full bg-black py-16 px-6">
// 				<div className="max-w-[1600px] mx-auto px-4 text-center">
// 					<h2 className="text-[#BE6B22] text-5xl font-bold mb-6">Gallery</h2>
// 					<p className="text-[#EAB308] text-xl font-medium mb-8 max-w-3xl mx-auto">
// 						Discover how we grow, process, and share our tobacco through short
// 						videos that highlight our story, people, and passion.
// 					</p>
// 					<div className="flex justify-between items-center my-4">
// 						<div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">
// 							Photo Gallery
// 						</div>
// 						<Link
// 							href="/photogallery"
// 							className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300"
// 						>
// 							View All →
// 						</Link>
// 					</div>
// 					{images.length > 0 ? (
// 						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// 							{images.map((item) => (
// 								<div
// 									key={item._id}
// 									className="relative w-full h-64 rounded-lg overflow-hidden"
// 								>
// 									<Image
// 										src={item.image.secureUrl}
// 										alt={item.caption || "Gallery image"}
// 										fill
// 										className="object-cover"
// 									/>
// 								</div>
// 							))}
// 						</div>
// 					) : (
// 						<div className="col-span-full text-[#EBCB66] text-lg">
// 							No images available.
// 						</div>
// 					)}
// 					<div className="flex justify-between items-center my-4">
// 						<div className="text-lg font-semibold font-['Poppins'] text-[#EBCB66]">
// 							Video Gallery
// 						</div>
// 						<Link
// 							href="/video-gallery"
// 							className="text-[#EBCB66] text-base font-semibold font-['Poppins'] hover:text-yellow-300"
// 						>
// 							View All →
// 						</Link>
// 					</div>
// 					{videos.length > 0 ? (
// 						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// 							{videos.map((video) => (
// 								<div
// 									key={video._id}
// 									className="relative w-full h-64 rounded-lg overflow-hidden"
// 								>
// 									<video
// 										src={video.video.secureUrl}
// 										className="w-full h-full object-cover"
// 										controls
// 										muted
// 										title={video.title}
// 									/>
// 								</div>
// 							))}
// 						</div>
// 					) : (
// 						<div className="col-span-full text-[#EBCB66] text-lg">
// 							No videos available.
// 						</div>
// 					)}
// 				</div>
// 			</section>

// 			<GetInTouch />
// 		</div>
// 	);
// }

export default function HomePage() {
	const utcNow =
		new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

	return (
		<main className="min-h-screen bg-white text-[#333]">
			<div className="mx-auto w-full max-w-[1120px] px-6 py-10">
				<header className="pb-6">
					<div className="flex flex-wrap items-end gap-x-3 gap-y-2">
						<h1 className="text-[56px] font-light leading-none tracking-tight text-[#444] sm:text-[72px]">
							Connection timed out
						</h1>
						<span className="inline-flex items-center rounded-full bg-[#e8e8e8] px-4 py-1 text-[14px] text-[#444]">
							Error code 522
						</span>
					</div>
					<p className="mt-4 text-[16px] text-[#666]">
						Visit{" "}
						<a
							href="https://www.cloudflare.com/"
							target="_blank"
							rel="noreferrer"
							className="text-[#2b6cb0] hover:underline"
						>
							cloudflare.com
						</a>{" "}
						for more information.
					</p>
					<p className="mt-2 text-[14px] text-[#777]">{utcNow}</p>
				</header>

				<section className="mt-8 border border-[#e1e1e1] bg-[#efefef]">
					<div className="px-6 py-12 sm:px-10">
						<div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
							<div className="text-center">
								<div className="relative mx-auto h-[120px] w-[160px]">
									<div className="mx-auto flex h-[120px] w-[160px] items-center justify-center">
										<svg
											width="140"
											height="96"
											viewBox="0 0 140 96"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<rect
												x="22"
												y="18"
												width="96"
												height="62"
												rx="8"
												stroke="#8f8f8f"
												strokeWidth="8"
											/>
											<circle cx="40" cy="34" r="5" fill="#8f8f8f" />
											<circle cx="56" cy="34" r="5" fill="#8f8f8f" />
										</svg>
									</div>
									<div className="absolute bottom-2 left-1/2 -translate-x-1/2">
										<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8cc63e] text-white">
											<svg
												width="18"
												height="14"
												viewBox="0 0 18 14"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M2 7.5L6.5 12L16 2"
													stroke="white"
													strokeWidth="2.5"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										</div>
									</div>
								</div>
								<div className="mt-4 text-[14px] text-[#666]">You</div>
								<div className="mt-1 text-[22px] font-light text-[#777]">
									Browser
								</div>
								<div className="mt-1 text-[24px] font-light text-[#8cc63e]">
									Working
								</div>
							</div>

							<div className="text-center">
								<div className="relative mx-auto h-[120px] w-[160px]">
									<div className="mx-auto flex h-[120px] w-[160px] items-center justify-center">
										<svg
											width="140"
											height="96"
											viewBox="0 0 140 96"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M50 70H92C108 70 120 58.5 120 44C120 31 109 20 94 20C89 20 84.5 21.4 80.7 23.7C75.3 14 64.6 7.8 52.5 7.8C35 7.8 20.8 20 20.8 35.2C20.8 35.9 20.8 36.6 20.9 37.3C12.4 41.3 7 49 7 58C7 66.5 14.2 70 23.3 70H50Z"
												fill="#8f8f8f"
											/>
										</svg>
									</div>
									<div className="absolute bottom-2 left-1/2 -translate-x-1/2">
										<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8cc63e] text-white">
											<svg
												width="18"
												height="14"
												viewBox="0 0 18 14"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M2 7.5L6.5 12L16 2"
													stroke="white"
													strokeWidth="2.5"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										</div>
									</div>
								</div>
								<div className="mt-4 text-[14px] text-[#666]">Auckland</div>
								<div className="mt-1 text-[22px] font-light text-[#2b6cb0]">
									VPS Nest Nepal
								</div>
								<div className="mt-1 text-[24px] font-light text-[#8cc63e]">
									Working
								</div>
							</div>

							<div className="text-center">
								<div className="relative mx-auto h-[120px] w-[160px]">
									<div className="mx-auto flex h-[120px] w-[160px] items-center justify-center">
										<svg
											width="140"
											height="96"
											viewBox="0 0 140 96"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M34 22C34 17.6 37.6 14 42 14H98C102.4 14 106 17.6 106 22V70C106 74.4 102.4 78 98 78H42C37.6 78 34 74.4 34 70V22Z"
												fill="#8f8f8f"
											/>
											<rect x="46" y="26" width="48" height="32" rx="4" fill="#a5a5a5" />
											<circle cx="92" cy="68" r="4" fill="#7a7a7a" />
										</svg>
									</div>
									<div className="absolute bottom-2 left-1/2 -translate-x-1/2">
										<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c9302c] text-white">
											<svg
												width="16"
												height="16"
												viewBox="0 0 16 16"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M4 4L12 12M12 4L4 12"
													stroke="white"
													strokeWidth="2.5"
													strokeLinecap="round"
												/>
											</svg>
										</div>
									</div>
								</div>
								<div className="mt-4 text-[14px] text-[#333]">
									tobacconepal.com
								</div>
								<div className="mt-1 text-[22px] font-light text-[#777]">
									Host
								</div>
								<div className="mt-1 text-[24px] font-light text-[#c9302c]">
									Error
								</div>
							</div>
						</div>
					</div>

					<div className="relative h-0 w-full">
						<div className="absolute left-1/2 top-0 -translate-x-1/2 border-l-[18px] border-r-[18px] border-t-[18px] border-l-transparent border-r-transparent border-t-[#efefef]" />
						<div className="absolute left-1/2 top-0 -translate-x-1/2 border-l-[19px] border-r-[19px] border-t-[19px] border-l-transparent border-r-transparent border-t-[#e1e1e1] -z-10" />
					</div>
				</section>

				<section className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-20">
					<div>
						<h2 className="text-[34px] font-light text-[#333]">
							What happened?
						</h2>
						<p className="mt-4 text-[15px] leading-7 text-[#666]">
							The initial connection between Cloudflare&apos;s network and the
							origin web server timed out. As a result, the web page can not be
							displayed.
						</p>
					</div>
					<div>
						<h2 className="text-[34px] font-light text-[#333]">
							What can I do?
						</h2>
						<p className="mt-4 text-[15px] font-semibold text-[#444]">
							If you&apos;re a visitor of this website:
						</p>
						<p className="mt-2 text-[15px] leading-7 text-[#666]">
							Please try again in a few minutes.
						</p>
						<p className="mt-6 text-[15px] font-semibold text-[#444]">
							If you&apos;re the owner of this website:
						</p>
						<p className="mt-2 text-[15px] leading-7 text-[#666]">
							Contact your hosting provider letting them know your web server is
							not completing requests. An Error 522 means that the request was
							able to connect to your web server, but that the request didn&apos;t
							finish. The most likely cause is that something on your server is
							hogging resources.
						</p>
					</div>
				</section>
			</div>
		</main>
	);
}
