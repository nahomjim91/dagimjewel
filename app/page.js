'use client';
import AboutSection from "@/components/About";
import Contact from "@/components/Contact";
import CraftsmanshipProcess from "@/components/CraftsmanshipProcess";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/Hero";
import Testimonial from "@/components/Testimonial";
import WorkCollection from "@/components/Works";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col ">
<HeroSection />
<AboutSection />
<WorkCollection/>
<CraftsmanshipProcess/>
<Testimonial/>
<Contact/>
<Footer/>
    </div>
  );
}
