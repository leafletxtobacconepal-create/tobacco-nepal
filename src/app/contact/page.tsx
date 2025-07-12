// ContactPage.tsx
"use client"; // ✅ OR leave it as a Server Component with dynamic import below

import React from "react";
import dynamic from "next/dynamic";
import HeroSection from "../../../components/contact/HeroSection";
import ContactForm from "../../../components/contact/ContactForm";

const Map = dynamic(() => import('../../../components/map/Map'), { ssr: false });

const ContactPage = () => {
    return (
        <>
            <HeroSection />
            <ContactForm />
            <Map />
        </>
    );
};

export default ContactPage;
