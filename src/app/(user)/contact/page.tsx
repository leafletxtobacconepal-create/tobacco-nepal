"use client";

import React, { useState } from "react";
import HeroSection from "../../../components/contact/HeroSection";
import ContactForm from "../../../components/contact/ContactForm";

const MAP_HEIGHT = 500;

const ContactPage = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <>
      <HeroSection />
      <ContactForm />
      {/* Map Section */}
    
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="w-full h-[400px] md:h-[500px] relative rounded-lg overflow-hidden shadow-lg">
            <div className="contact-map-section relative">
              {/* Skeleton loader as an overlay */}
              <div
                className={`map-skeleton absolute inset-0 bg-gray-200 animate-pulse ${
                  mapLoaded ? "hidden" : "block"
                }`}
                style={{ height: MAP_HEIGHT }}
              />
              <iframe
                title="Our Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.123456789!2d85.3240!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190a1234567%3A0xabcdef123456789!2sKathmandu!5e0!3m2!1sen!2snp!4v1680000000000!5m2!1sen!2snp"
                width="100%"
                height={MAP_HEIGHT}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;