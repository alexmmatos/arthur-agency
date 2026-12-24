import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { McpSection } from "@/components/sections/McpSection";
import { VibeCoding } from "@/components/sections/VibeCoding";
import { CustomAI } from "@/components/sections/CustomAI";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Stack } from "@/components/sections/Stack";
import { FinalCta } from "@/components/sections/FinalCta";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <WhatWeDo />
        <McpSection />
        <VibeCoding />
        <CustomAI />
        <HowWeWork />
        <Stack />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
