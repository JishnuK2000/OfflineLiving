"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search } from "lucide-react";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-transparent"
    >
      <div className="flex items-center gap-8">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          <span className="text-accent">●</span> OFFLINE LIVING
        </Link>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium tracking-widest text-zinc-400">
          <Link href="#" className="hover:text-white transition-colors">EXPERIENCES</Link>
          <Link href="#" className="hover:text-white transition-colors">COMMUNITY</Link>
          <Link href="#" className="hover:text-white transition-colors">WORKSHOPS</Link>
          <Link href="#" className="hover:text-white transition-colors">ABOUT</Link>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group hidden sm:block">
          <input 
            type="text" 
            placeholder="Search experiences..." 
            className="bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm w-48 focus:w-64 transition-all outline-none focus:border-accent"
          />
          <Search className="absolute right-3 top-2 w-4 h-4 text-zinc-400" />
        </div>
        <button className="bg-accent text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300">
          START SEEKING
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
