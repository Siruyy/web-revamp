'use client';

import React from 'react';
import SectionWrapper from './SectionWrapper';
import { MapPin } from 'lucide-react';

const MapSection = () => {
  return (
    <SectionWrapper id="location" className="!p-0 !max-w-none">
        <div className="relative h-[500px] w-full bg-gray-200">
            {/* Overlay Card */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-white p-8 shadow-2xl rounded-lg max-w-sm w-[90%] text-center">
                 <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-4 text-gold-500">
                    <MapPin size={32} />
                 </div>
                 <h3 className="font-serif text-2xl font-bold text-navy-900 mb-2">Visit Our Office</h3>
                 <p className="text-gray-600 mb-6">
                    3190 HW-160, Suite F<br/>Pahrump, Nevada 89048
                 </p>
                 <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-navy-900 text-white font-bold py-3 px-8 rounded hover:bg-gold-500 hover:text-navy-900 transition-colors"
                >
                    GET DIRECTIONS
                 </a>
            </div>

            {/* Iframe for Google Maps */}
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3224.238634563853!2d-115.987654!3d36.198765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDExJzU1LjYiTiAxMTXCsDU5JzE1LjYiVw!5e0!3m2!en!us!4v1620000000000!5m2!en!us" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) opacity(0.8)' }} 
                allowFullScreen="" 
                loading="lazy"
                title="Office Location"
            ></iframe>
        </div>
    </SectionWrapper>
  );
};

export default MapSection;
