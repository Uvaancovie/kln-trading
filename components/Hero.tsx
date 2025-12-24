import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40">
          <img 
            src="https://lh3.googleusercontent.com/p/AF1QipMjA2LuVrZPzEh-H-YcRnGFxK5RP6r6g4pp24OU=s1360-w1360-h1020-rw" 
            alt="KLN Trading Store Interior" 
            className="w-full h-full object-cover"
          />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-brand-black/40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="lg:w-2/3">
          <div className="inline-block px-4 py-1 bg-brand-orange/10 border border-brand-orange/30 rounded-full mb-6">
            <span className="text-brand-orange font-semibold tracking-wide uppercase text-xs">
              Premier Industrial Supplier
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            Quality Electrical,<br />
            Plumbing & <span className="text-brand-orange">Automotive</span> Supplies
          </h1>
          <p className="mt-4 text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed font-medium">
            Your trusted partner for specialized equipment. We offer a comprehensive "three-in-one" solution for all your industrial and home improvement needs in Craigieburn and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-brand-orange hover:bg-orange-600 md:text-lg transition-transform hover:scale-105"
            >
              View Products
              <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-bold rounded-lg text-white hover:bg-white hover:text-brand-black md:text-lg transition-colors"
            >
              Visit Store
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};