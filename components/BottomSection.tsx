"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const BottomSection = () => {
  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bottom.jpg"
          alt="Offline Living Bottom"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.h2
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-black tracking-tighter mb-12"
        >
          RECONNECT <br />
          <span className="text-accent italic">NOW</span>
        </motion.h2>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="bg-accent text-white px-12 py-5 rounded-full text-sm font-bold tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 transform hover:scale-105 shadow-2xl shadow-accent/20">
            JOIN THE MOVEMENT
          </button>
          <button className="bg-transparent border-2 border-white/20 text-white px-12 py-5 rounded-full text-sm font-bold tracking-[0.2em] hover:bg-white/10 transition-all duration-500">
            LEARN MORE
          </button>
        </motion.div>

        <p className="mt-16 text-zinc-400 text-xs tracking-[0.3em] font-medium uppercase opacity-50">
          Building healthier, more balanced lifestyles since 2026.
        </p>
      </div>

      {/* Footer minimal */}
      <div className="absolute bottom-8 left-0 right-0 px-8 flex justify-between items-center text-[10px] tracking-widest text-zinc-500 font-bold uppercase">
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
        <div className="flex gap-4">
          <span>Instagram</span>
          <span>Twitter</span>
          <span>Spotify</span>
        </div>
      </div>
    </section>
  );
};

export default BottomSection;
