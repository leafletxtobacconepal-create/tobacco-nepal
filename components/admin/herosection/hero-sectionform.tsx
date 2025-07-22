


"use client";
import AddHeroSection from "./addherosection";
import EditHeroSection from "./editherosection";
import type { HeroSection } from "../../../src/app/types";

interface HeroSectionFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (heroSection: HeroSection, imageFile?: File) => Promise<void>;
  initialHeroSection?: HeroSection;
  isLoading: boolean;
}

export default function HeroSectionForm({
  isOpen,
  onClose,
  onSubmit,
  initialHeroSection,
  isLoading,
}: HeroSectionFormProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-y-auto max-h-[90vh] p-8">
          {initialHeroSection ? (
            <EditHeroSection
              initialHeroSection={initialHeroSection}
              onSubmit={onSubmit}
              onClose={onClose}
              isLoading={isLoading}
            />
          ) : (
            <AddHeroSection
              onSubmit={onSubmit}
              onClose={onClose}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
}