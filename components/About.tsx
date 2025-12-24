import React from 'react';
import { CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative">
             <div className="absolute -top-4 -left-4 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl"></div>
            <img
              className="relative rounded-2xl shadow-2xl ring-1 ring-gray-900/10 w-full object-cover h-[500px]"
              src="https://lh3.googleusercontent.com/p/AF1QipNnH_X3HkxKCJ3HdH9VRm2j5x5-1WTCv2O_s6Lo=s1360-w1360-h1020-rw"
              alt="KLN Trading Stock Shelves"
            />
            <div className="absolute -bottom-6 -right-6 bg-brand-orange text-white p-6 rounded-xl shadow-lg hidden md:block">
              <p className="text-4xl font-black">5.0</p>
              <p className="text-sm font-medium opacity-90">Google Rating</p>
              <div className="flex text-white mt-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0">
            <h2 className="text-3xl font-black text-gray-900 sm:text-4xl mb-6">
              Suppliers of Quality Since Day One
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              KLN Trading is your dedicated supplier for quality plumbing, electrical, and automotive needs. Located conveniently in Roseneath, we pride ourselves on a diverse inventory that saves you time and ensures your projects are completed with the best materials.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-brand-orange" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-bold text-gray-900">Diverse Inventory</h4>
                  <p className="mt-1 text-gray-500">From chrome-plated mixers to electrical spares, we stock it all.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-brand-orange" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-bold text-gray-900">Trusted Brands</h4>
                  <p className="mt-1 text-gray-500">We carry reliable names like "Essential" and "SAY PLUMB".</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-brand-orange" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-bold text-gray-900">Expert Advice</h4>
                  <p className="mt-1 text-gray-500">Our team knows the trade and can help you find exactly what you need.</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <blockquote className="border-l-4 border-brand-orange pl-4 italic text-gray-600">
                "The store offers a three-in-one solution for plumbing, electrical, and automotive needs."
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};