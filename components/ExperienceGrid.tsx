"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "Mountain Whisper",
    location: "Alps Range",
    image: "/top.jpg",
    description: "Connect with the silence of the peaks."
  },
  {
    id: 2,
    title: "Forest Bathing",
    location: "Black Forest",
    image: "/bottom.jpg",
    description: "Deep immersion in cedar-scented air."
  },
  {
    id: 3,
    title: "Earth Pottery",
    location: "Local Studio",
    image: "/top.jpg",
    description: "Feel the clay, forget the glass."
  },
  {
    id: 4,
    title: "Star Gazing",
    location: "Dark Sky Park",
    image: "/bottom.jpg",
    description: "Watch the universe, not the screen."
  }
];

const ExperienceGrid = () => {
  return (
    <section className="py-32 px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-sm font-bold tracking-[0.4em] text-accent mb-4 uppercase">Recommendations</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tighter">
              MEANINGFUL <br /> EXPERIENCES
            </h3>
          </div>
          <p className="text-zinc-500 max-w-sm text-sm font-medium leading-relaxed">
            Curated offline activities designed to help you rediscover the joy of presence and genuine connection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group relative h-[500px] overflow-hidden rounded-2xl bg-zinc-900"
            >
              <Image 
                src={exp.image} 
                alt={exp.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transition-transform duration-500 transform translate-y-4 group-hover:translate-y-0">
                <span className="text-accent text-[10px] font-bold tracking-[0.3em] uppercase">{exp.location}</span>
                <h4 className="text-2xl font-black mt-2 mb-4">{exp.title}</h4>
                <p className="text-sm text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-6">
                  {exp.description}
                </p>
                <button className="flex items-center gap-2 text-white text-xs font-bold tracking-widest border-b border-white/20 pb-2 group-hover:border-accent transition-colors">
                  EXPLORE <ArrowRight className="w-3 h-3 text-accent" />
                </button>
              </div>

              <div className="absolute top-6 left-6 w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-xs font-bold bg-black/50 backdrop-blur-sm">
                0{index + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceGrid;
