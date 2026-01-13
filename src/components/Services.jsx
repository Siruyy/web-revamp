import React from 'react';
import { Home, Building2, TrendingUp, Handshake } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import Image from 'next/image';

const ServiceCard = ({ icon: Icon, title, desc, img }) => (
  <div className="group relative overflow-hidden bg-white shadow-lg h-96 transition-all duration-300 hover:-translate-y-2">
    <div className="absolute inset-0">
      <Image src={img} alt={title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 25vw" />
      <div className="absolute inset-0 bg-navy-900/80 group-hover:bg-navy-900/70 transition-colors" />
    </div>
    
    <div className="relative h-full p-8 flex flex-col justify-end text-white z-10">
      <Icon className="w-12 h-12 text-gold-500 mb-4" />
      <h3 className="font-serif text-2xl font-bold mb-3 border-b-2 border-gold-500 pb-2 inline-block w-fit">
        {title}
      </h3>
      <p className="text-gray-200 text-sm line-clamp-4 group-hover:line-clamp-none transition-all">
        {desc}
      </p>
    </div>
  </div>
);

const Services = () => {
  const services = [
    {
      title: "Private Residential",
      desc: "Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!",
      icon: Home,
      img: "/images/rs=w1200,h600,cgtrue.jpg"
    },
    {
      title: "Commercial & Luxury",
      desc: "Large or small, condo or mansion, we can find it and get at the price that's right. Fixer-uppers? Luxury? We can help with all of it!",
      icon: Building2,
      img: "/images/rs=w1534,m.jpg"
    },
    {
      title: "Market Expertise",
      desc: "We live, work, and play in this community. Happy to help you find where to put your hard-earned dollars. Rely on our deep local knowledge.",
      icon: TrendingUp,
      img: "/images/rs=w1300,h800.jpg"
    },
    {
      title: "Financial Guidance",
      desc: "If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need.",
      icon: Handshake,
      img: "/images/rs=w1300,h800 (4).jpg"
    }
  ];

  return (
    <div className="bg-navy-50">
      <SectionWrapper id="services">
        <div className="text-center mb-16">
          <h4 className="text-gold-500 font-bold uppercase tracking-widest mb-2">Our Expertise</h4>
          <h2 className="font-serif text-4xl text-navy-900">Comprehensive Real Estate Services</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, idx) => (
            <ServiceCard key={idx} {...s} />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Services;
