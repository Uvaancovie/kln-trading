import React from 'react';
import { Zap, Droplets, Wrench, ShieldCheck, Truck, Package } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    title: 'Electrical Supplies',
    description: 'Comprehensive range of electrical spares, cables, and fittings for both residential and industrial projects.',
    icon: <Zap className="h-8 w-8 text-white" />,
  },
  {
    title: 'Plumbing Solutions',
    description: 'High-quality chrome-plated mixers, taps, stop cocks, connectors, and durable piping systems.',
    icon: <Droplets className="h-8 w-8 text-white" />,
  },
  {
    title: 'Automotive Parts',
    description: 'Essential automotive spares and tools to keep your vehicles and machinery running smoothly.',
    icon: <Wrench className="h-8 w-8 text-white" />,
  },
];

const features = [
  { name: 'Quality Guaranteed', icon: ShieldCheck, desc: 'Top brands like "Essential" and "SAY PLUMB"' },
  { name: 'Local Supplier', icon: Truck, desc: 'Serving Craigieburn, Roseneath & surrounds' },
  { name: 'Large Inventory', icon: Package, desc: 'Diverse stock readily available' },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-orange font-bold tracking-wide uppercase">What We Offer</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            The Three-in-One Solution
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            KLN Trading simplifies your sourcing by providing top-tier products across three critical categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
              <div className="p-8">
                <div className="w-16 h-16 bg-brand-black rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-orange transition-colors duration-300 shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="bg-gray-50 px-8 py-4 border-t border-gray-100">
                <a href="#contact" className="text-brand-orange font-semibold hover:text-brand-black flex items-center gap-2">
                  Inquire Stock <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-gray-200 pt-10">
           <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {features.map((item) => (
                <div key={item.name} className="flex items-center justify-center md:justify-start gap-4">
                  <div className="flex-shrink-0">
                    <item.icon className="h-8 w-8 text-brand-orange" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};