'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import Image from 'next/image';

const FAQItem = ({ question, answer, isOpen, toggle }) => {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden mb-4 bg-white hover:shadow-md transition-shadow duration-300">
      <button 
        onClick={toggle}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
      >
        <span className={`font-serif text-lg font-medium transition-colors ${isOpen ? 'text-gold-500' : 'text-navy-900'}`}>
          {question}
        </span>
        <div className={`p-2 rounded-full ${isOpen ? 'bg-gold-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Where do I begin if I want to buy a property?",
      answer: "Start with your goals. We'll map the market, filter the noise, and guide you from search to closing. We recommend getting pre-approved for a mortgage first to understand your budget."
    },
    {
      question: "How do I know what I can realistically afford?",
      answer: "We help you evaluate your finances, expected costs, and long-term plans to set a budget that's realistic, comfortable, and sustainable — not just what a bank might approve on paper."
    },
    {
      question: "What mistakes do buyers usually make?",
      answer: "The most common mistakes include rushing decisions, focusing only on price, and overlooking long-term value. Our role is to help you avoid these pitfalls with clear guidance and market insight."
    },
    {
      question: "Can you support me with financing?",
      answer: "Absolutely. We have a network of trusted lenders and financial advisors we can refer you to, ensuring you get the best rates and terms for your situation."
    }
  ];

  return (
    <div className="bg-white py-20">
      <SectionWrapper id="faq">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Visual Side (Hidden on mobile or used for image) */}
          <div className="w-full md:w-1/3 hidden md:block">
             <div className="sticky top-32">
                 <h4 className="text-gold-500 font-bold uppercase tracking-widest mb-2">Common Questions</h4>
                 <h2 className="font-serif text-4xl text-navy-900 mb-6">Questions You're Probably Asking</h2>
                 <Image 
                    src="/images/rs=w719,h480.jpg" 
                    alt="Interior Design" 
                    width={719}
                    height={480}
                    className="rounded-lg shadow-xl w-full h-auto object-cover"
                 />
             </div>
          </div>

          {/* Accordion Side */}
          <div className="w-full md:w-2/3">
             <div className="md:hidden mb-8">
                 <h4 className="text-gold-500 font-bold uppercase tracking-widest mb-2">Common Questions</h4>
                 <h2 className="font-serif text-4xl text-navy-900">Questions You're Probably Asking</h2>
             </div>
            {faqs.map((faq, idx) => (
              <FAQItem 
                key={idx} 
                {...faq} 
                isOpen={idx === openIndex} 
                toggle={() => setOpenIndex(idx === openIndex ? -1 : idx)} 
              />
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default FAQ;
