"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { ChevronRight, Sun } from "lucide-react";
import Image from "next/image";

interface GlassSliderProps {
  onUnlock: () => void;
}

const GlassSlider: React.FC<GlassSliderProps> = ({ onUnlock }) => {
  const x = useMotionValue(0);
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Transform x position to various values
  const opacity = useTransform(x, [0, 100], [1, 0]);
  const textOpacity = useTransform(x, [0, 200], [0.6, 0]);
  const glintOpacity = useTransform(x, [0, 50], [1, 0]);
  const scale = useTransform(x, [0, 280], [1, 1.1]);

  // Constraints for the slider
  const sliderWidth = 320;
  const handleSize = 64;
  const maxDrag = sliderWidth - handleSize - 8;

  useEffect(() => {
    return x.onChange((latest) => {
      if (latest >= maxDrag && !isCompleted) {
        setIsCompleted(true);
        setTimeout(onUnlock, 400); // Small delay for visual completion
      }
    });
  }, [x, isCompleted, maxDrag, onUnlock]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Blurred Background Hint */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/top.jpg" 
          alt="Background" 
          fill 
          className="object-cover opacity-30 blur-2xl transition-transform duration-[3s] scale-110"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-24">
        {/* Welcome Text */}
        <div className="text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <Sun className="w-12 h-12 text-accent mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-2">
              READY TO <span className="text-accent italic">RECONNECT?</span>
            </h1>
            <p className="text-zinc-500 text-sm tracking-[0.3em] font-medium uppercase font-sans">
              OFFLINE LIVING EST. 2026
            </p>
          </motion.div>
        </div>

        {/* The Slider */}
        <div className="relative">
          {/* Slider Track */}
          <div 
            className="relative h-[72px] rounded-full bg-white/5 border border-white/10 backdrop-blur-xl flex items-center p-1 overflow-hidden"
            style={{ width: sliderWidth }}
          >
            {/* Shimmering Text */}
            <motion.div 
              style={{ opacity: textOpacity }}
              className="absolute inset-0 flex items-center justify-center pl-10 select-none pointer-events-none"
            >
              <div className="relative overflow-hidden">
                <span className="text-white/30 text-xs font-bold tracking-[0.4em] uppercase">
                  Slide to Reconnect
                </span>
                {/* Visual Glint Effect */}
                <motion.div 
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                  className="absolute top-0 bottom-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
              </div>
            </motion.div>

            {/* Draggable Knob */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: maxDrag }}
              dragElastic={0}
              dragTransition={{ bounceStiffness: 500, bounceDamping: 50 }}
              style={{ x }}
              whileTap={{ scale: 0.95 }}
              className="relative z-20 w-16 h-16 rounded-full bg-white flex items-center justify-center cursor-grab active:cursor-grabbing shadow-[0_0_20px_rgba(255,255,255,0.3)] group"
            >
              <ChevronRight className="w-6 h-6 text-black transition-transform group-active:scale-120" />
            </motion.div>
          </div>

          {/* Success Indicator */}
          <AnimatePresence>
            {isCompleted && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-full h-full rounded-full bg-accent/20 blur-xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-12 left-0 right-0 text-center"
      >
        <span className="text-[10px] text-zinc-600 font-bold tracking-[0.5em] uppercase">
          Experience Reality Firsthand
        </span>
      </motion.div>
    </motion.div>
  );
};

export default GlassSlider;
