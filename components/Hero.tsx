"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image 
          src="/top.jpg" 
          alt="Offline Living Top" 
          fill 
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-accent tracking-[0.5em] font-bold text-sm mb-4"
        >
          DISCOVER THE REAL WORLD
        </motion.p>
        
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="text-6xl md:text-9xl font-black tracking-tighter leading-none mb-8"
        >
          VISIT <br />
          <span className="text-white">OUTSIDE</span>
        </motion.h1>

        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mt-12 border-t border-white/10 pt-8">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-left max-w-xs"
          >
            <p className="text-sm text-zinc-400 leading-relaxed font-medium">
              Offline Living is an invitation to disconnect from the digital noise and reconnect with meaningful human experiences and nature.
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <div className="text-right">
              <span className="block text-xs text-zinc-500 tracking-widest">CURRENT FOCUS</span>
              <span className="block text-lg font-bold">WILDERNESS</span>
            </div>
            <div className="w-12 h-px bg-accent" />
          </motion.div>
        </div>
      </div>

      {/* Floating scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-[10px] tracking-[0.3em] font-bold text-zinc-500 mb-2">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
