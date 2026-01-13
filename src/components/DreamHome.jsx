'use client';

import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { Search, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const DreamHome = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        // Feedback animation or logic could go here
        alert(`Searching for: ${searchTerm}`);
    };

  return (
    <div className="bg-navy-900 text-white relative overflow-hidden py-24">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-500/10 -skew-x-12 transform translate-x-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-navy-800 rounded-full blur-3xl opacity-50" />

      <SectionWrapper id="dream-home">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            <div className="w-full lg:w-1/2">
                <h4 className="text-gold-500 font-bold uppercase tracking-widest mb-4">Start Your Journey</h4>
                <h2 className="font-serif text-5xl md:text-6xl mb-6 leading-tight">
                    Find Your <span className="text-gold-500 italic">Dream Home</span>
                </h2>
                <p className="text-gray-300 text-lg mb-8 max-w-lg">
                    Browse our exclusive listings. From modern condos to luxury estates, we have the keys to your next chapter.
                </p>
                
                <form onSubmit={handleSearch} className="relative max-w-md group">
                    <input 
                        type="text" 
                        placeholder="Enter City, Zip, or Address..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-4 pl-6 pr-16 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
                    />
                    <button 
                        type="submit"
                        className="absolute right-2 top-2 p-2 bg-gold-500 rounded-full text-navy-900 hover:scale-110 transition-transform duration-300"
                    >
                        <Search size={24} />
                    </button>
                    {/* Feedback Tooltip/Label */}
                    <div className="absolute -bottom-8 left-6 text-sm text-gold-500 opacity-0 group-focus-within:opacity-100 transition-opacity">
                        Press Enter to search
                    </div>
                </form>
            </div>

            {/* Illustration / Card visual inspired by inspo */}
            <div className="w-full lg:w-1/2 relative">
                <div className="relative z-10 bg-white p-2 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                    <Image 
                        src="/images/rs=w1200,h600.jpg" 
                        alt="Dream Home" 
                        width={1200}
                        height={600}
                        className="rounded-xl w-full h-64 object-cover"
                    />
                    <div className="p-6">
                        <div className="flex justify-between items-end">
                            <div>
                                <h3 className="text-navy-900 font-serif text-2xl font-bold">Luxury Villa</h3>
                                <p className="text-gray-500">Pahrump, NV</p>
                            </div>
                            <div className="text-right">
                                <p className="text-gold-500 font-bold text-xl">$1,250,000</p>
                                <button className="text-navy-900 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all mt-2">
                                    View Details <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Back Card */}
                <div className="absolute top-4 -right-4 w-full h-full bg-navy-800 rounded-2xl -z-0 opacity-50 transform -rotate-1" />
            </div>

        </div>
      </SectionWrapper>
    </div>
  );
};

export default DreamHome;
