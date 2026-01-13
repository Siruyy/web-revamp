'use client';

import React from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';
import Image from 'next/image';


const Gallery = () => {
    // Using a curated list of images provided
    const images = [
        "/images/rs=w1200,h600,cgtrue,m.jpg",
        "/images/rs=w1300,h800 (1).jpg",
        "/images/rs=w1300,h800 (2).jpg", 
        "/images/rs=w1534,m (1).jpg",
        "/images/rs=w719,h480.jpg",
        "/images/rs=w1300,h800 (4).jpg"
    ];

  return (
    <div className="bg-navy-50 py-20">
      <SectionWrapper id="gallery">
        <div className="text-center mb-12">
            <h4 className="text-gold-500 font-bold uppercase tracking-widest mb-2">Portfolio</h4>
            <h2 className="font-serif text-4xl text-navy-900">Luxury Living Gallery</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px]">
            {images.map((src, idx) => (
                <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className={`relative rounded-lg overflow-hidden shadow-lg group cursor-pointer ${
                        idx === 0 || idx === 3 ? 'md:col-span-2 md:row-span-2' : ''
                    }`}
                >
                    <Image 
                        src={src} 
                        alt={`Gallery ${idx + 1}`} 
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/40 transition-colors duration-300" />
                </motion.div>
            ))}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Gallery;
