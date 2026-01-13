import React from 'react';
import SectionWrapper from './SectionWrapper';
import Image from 'next/image';

const About = () => {
  return (
    <div className="bg-white">
      <SectionWrapper id="about">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute top-4 left-4 w-full h-full border-2 border-gold-500 z-0 hidden md:block transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
            <Image 
              src="/images/cr=w730,h730 (2).jpg" 
              alt="Marci Metzger" 
              width={730}
              height={730}
              className="w-full h-auto relative z-10 shadow-xl"
            />
          </div>

          {/* Text */}
          <div className="w-full md:w-1/2 text-left">
            <h4 className="text-gold-500 font-bold uppercase tracking-widest mb-2">About Us</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-navy-900 mb-6">Realtor for nearly 3 Decades!</h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              We helped nearly 90 clients in 2021, and closed <span className="font-semibold text-navy-900">28.5 million</span> in sales!
              Our team works hard everyday to grow and learn, so that we may continue to excel in our market. 
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our clients deserve our best, & we want to make sure our best is better every year.
              Don't Just List it... <span className="text-gold-500 font-bold">Get it SOLD!</span> We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="border border-navy-100 p-6 rounded-sm bg-navy-50 w-full">
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">Guide to Buyers</h3>
                <p className="text-sm text-gray-500">
                  Nobody knows the market like we do. Enjoy having a pro at your service. Market analysis, contractors on speed dial & more!
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default About;
