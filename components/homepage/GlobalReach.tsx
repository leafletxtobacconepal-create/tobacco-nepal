// 'use client';

// import { useState, useEffect } from 'react';

// import type { GlobalReach } from '../../types';

// export default function GlobalReach() {
//   const [stats, setStats] = useState<GlobalReach | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/global/reach/stats`, {
//           method: 'GET',
//           headers: { 'Content-Type': 'application/json' },
//         });

//         if (!response.ok) {
//           throw new Error(`API request failed with status ${response.status}`);
//         }

//         const data = await response.json();
//         console.log('API Response:', data);

//         if (!data.success || !data.data || data.data.length === 0) {
//           throw new Error('No stats data available');
//         }

//         setStats(data.data[0]);
//       } catch (err: unknown) {
//         console.error('Fetch Error:', err);
//         if (err instanceof Error) {
//           setError(err.message);
//         } else {
//           setError('Something went wrong. Please try again later.');
//         }
//       }
//     };

//     fetchStats();
//   }, []);

//   if (error) {
//     return (
//       <div className="text-center py-16 text-red-500" role="alert">
//         {error}
//       </div>
//     );
//   }

//   if (!stats) {
//     return (
//       <div className="text-center py-16 text-white">
//         <svg className="animate-spin h-8 w-8 text-[#EAB308] mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z"></path>
//         </svg>
//         <span>Loading...</span>
//       </div>
//     );
//   }

//   return (
//     <section className="w-full bg-black shadow-md py-16">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="text-center mb-12">
//           <h2 className="text-[#DA8942] text-5xl font-bold font-['Poppins'] leading-tight mb-6">Our Global Reach</h2>
//           <p className="text-[#EAB308] text-lg font-medium font-['Montserrat'] leading-7 max-w-4xl mx-auto">
//             We provide comprehensive tobacco export services to distributors and businesses worldwide, ensuring quality products reach global markets.
//           </p>
//         </div>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
//             <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.countriesServed}+</div>
//             <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Countries Served</div>
//           </div>
//           <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
//             <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.continents}</div>
//             <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Continents</div>
//           </div>
//           <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
//             <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.yearsOfExport}+</div>
//             <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Years of Export</div>
//           </div>
//           <div className="bg-neutral-800 rounded-xl shadow-[0px_4px_20px_0px_rgba(234,179,8,0.06)] p-6 text-center">
//             <div className="text-[#EAB308] text-4xl font-bold font-['Montserrat'] leading-10 mb-2">{stats.globalPartnerships}+</div>
//             <div className="text-[#BE6B22] text-base font-semibold font-['Montserrat'] leading-tight">Global Partners</div>
//           </div>
//         </div>
//         <div className="text-center">
//           <button
//             className="bg-[#DE8855] text-white text-base font-semibold font-['Poppins'] px-8 py-4 rounded-lg shadow-lg hover:bg-orange-500 transition-colors"
//             aria-label="View our tobacco products"
//           >
//             View Products
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }