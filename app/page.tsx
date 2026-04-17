"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExperienceGrid from "@/components/ExperienceGrid";
import BottomSection from "@/components/BottomSection";
import GlassSlider from "@/components/GlassSlider";

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <main className="relative bg-black min-h-screen">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <GlassSlider key="slider" onUnlock={() => setIsUnlocked(true)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <Navbar />

            {/* Hero Section */}
            <Hero />

            {/* Blending Section - The Transition */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
              {/* <div className="absolute inset-0 z-0">
                <Image
                  src="/top.jpg"
                  alt="Blur background"
                  fill
                  className="object-cover blur-[100px] opacity-20"
                />
              </div> */}

              <div className="relative text-center px-4 max-w-4xl z-10">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight mb-8">
                  DITCH THE SCREEN. <br />
                  <span className="text-stroke text-transparent">EMBRACE THE MOMENT.</span>
                </h2>
                <div className="w-16 h-px bg-accent mx-auto mb-8" />
                <p className="text-zinc-400 text-lg font-medium max-w-2xl mx-auto leading-relaxed italic">
                  "The best things in life aren't on a screen. They're found in the crisp morning air, the warmth of a shared meal, and the quiet stillness of the woods."
                </p>
              </div>
            </section>

            {/* Experiences Grid */}
            <ExperienceGrid />

            {/* Bottom Section */}
            <BottomSection />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
