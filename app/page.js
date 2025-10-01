'use client';
import AboutSection from "@/components/About";
import CraftsmanshipProcess from "@/components/CraftsmanshipProcess";
import Header from "@/components/Header";
import HeroSection from "@/components/Hero";
import WorkCollection from "@/components/Works";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col gap-">
<HeroSection />
<AboutSection />
<WorkCollection/>
<CraftsmanshipProcess/>
    </div>
  );
}
