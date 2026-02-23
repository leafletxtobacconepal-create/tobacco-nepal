"use client";

import React from 'react';

export default function BackButton() {
  return (
    <button 
      type="button"
      onClick={() => window.history.back()}
      className="w-28 h-12 bg-gray-100 rounded-lg text-gray-600 text-base font-medium hover:bg-gray-200 transition-colors cursor-pointer"
    >
      Back
    </button>
  );
}