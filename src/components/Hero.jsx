'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-navy-900/40 z-10" />
        <Image 
          src="/images/rs=w1200,h600,cgtrue,m.jpg" 
          alt="Luxury Home" 
          fill
          priority
          className="object-cover animate-slow-zoom" 
          sizes="100vw"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl px-4 text-white">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold-400 font-bold tracking-[0.2em] mb-4 text-sm md:text-base uppercase"
        >
          The Ridge Realty Group
        </motion.h2>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight"
        >
          Pahrump Realtor
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
        >
          Helping nearly 90 clients in 2021 with over $28.5 million in closed sales.
          Your dream home awaits.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a 
            href="#contact" 
            className="inline-block bg-gold-500 text-navy-900 font-semibold px-8 py-4 rounded-sm hover:bg-white transition-colors duration-300"
          >
            FIND YOUR DREAM HOME
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 z-20 text-white animate-bounce"
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
