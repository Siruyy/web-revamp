'use client';

import React from 'react';
import SectionWrapper from './SectionWrapper';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <footer id="contact" className="bg-navy-900 text-white pt-20 pb-10">
      <SectionWrapper className="!py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h4 className="text-gold-500 font-bold uppercase tracking-widest mb-4">Get in Touch</h4>
            <h2 className="font-serif text-4xl mb-8">Let's Discuss Your Real Estate Goals</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h5 className="font-bold text-lg">Visit Us</h5>
                  <p className="text-gray-400">3190 HW-160, Suite F<br/>Pahrump, Nevada 89048</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h5 className="font-bold text-lg">Call Us</h5>
                  <p className="text-gray-400 hover:text-white transition-colors">
                    <a href="tel:2069196886">(206) 919-6886</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-gold-500 w-6 h-6 mt-1" />
                <div>
                  <h5 className="font-bold text-lg">Office Hours</h5>
                  <p className="text-gray-400">Mon-Sun: 8:00 AM – 7:00 PM</p>
                  <p className="text-xs text-gray-500 mt-1">Appointments outside office hours available upon request.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white/5 p-8 rounded-lg backdrop-blur-sm border border-white/10">
            <h3 className="font-serif text-2xl mb-6">Send a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full bg-navy-800 border-none rounded p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500" />
                <input type="text" placeholder="Last Name" className="w-full bg-navy-800 border-none rounded p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full bg-navy-800 border-none rounded p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500" />
              <textarea rows="4" placeholder="How can we help?" className="w-full bg-navy-800 border-none rounded p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500"></textarea>
              <button className="w-full bg-gold-500 text-navy-900 font-bold py-3 rounded hover:bg-white transition-colors duration-300">
                SEND MESSAGE
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 mt-20 pt-8 text-center text-gray-500 text-sm">
          <p>© 2023 Marci METZGER Homes. All Rights Reserved.</p>
          <div className="mt-2 text-xs">
            <a href="#" className="hover:text-gold-500">Privacy Policy</a> • <a href="#" className="hover:text-gold-500">Terms of Service</a>
          </div>
        </div>
      </SectionWrapper>
    </footer>
  );
};

export default Contact;
