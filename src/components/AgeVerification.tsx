"use client";

import { useRouter, usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";

const AgeVerification = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [isClient, setIsClient] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;
  if (!showPopup) return null;
  if (
  pathname === "/age-restricted" ||
  pathname === "/login" ||
  pathname === "/admin/login"
)
  return null;

  const handleYes = () => {
    setShowPopup(false);
  };

  const handleNo = () => {
    router.push("/age-restricted");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg text-white text-center w-80">
        <div className="text-yellow-400 text-2xl mb-4">⚠️</div>
        <h2 className="text-xl mb-4">Age Verification</h2>
        <p className="mb-4">
          You must be 21 years or older to enter Tobacco Nepal. Are you of legal age?
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleYes}
            className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 cursor-pointer"
          >
            Yes, I am 21+
          </button>
          <button
            onClick={handleNo}
            className="bg-gray-600 px-4 py-2 rounded hover:bg-gray-700 cursor-pointer"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgeVerification;
