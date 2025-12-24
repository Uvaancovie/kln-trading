import React from 'react';
import { Check } from 'lucide-react';

const categories = [
  {
    title: "Plumbing Supplies",
    subtitle: "Professional & Residential",
    items: [
        "Chrome-plated Mixers (Bath, Basin, Shower)",
        "SAY PLUMB Taps & Fittings",
        "Stop Cocks & Connectors",
        "Copper & PVC Piping (All Sizes)",
        "Drainage & Sewage Fittings",
        "Geyser Components & Valves"
    ],
    image: "https://lh3.googleusercontent.com/p/AF1QipNnH_X3HkxKCJ3HdH9VRm2j5x5-1WTCv2O_s6Lo=s1360-w1360-h1020-rw"
  },
  {
    title: "Electrical Equipment",
    subtitle: "Industrial & Domestic",
    items: [
        "Circuit Breakers & DB Boards",
        "House Wiring & Cabling",
        "Switches & Sockets (Essential Brand)",
        "Light Fittings (Indoor & Outdoor)",
        "Industrial Electrical Spares",
        "Extension Cords, Plugs & Adaptors"
    ],
    image: "https://lh3.googleusercontent.com/p/AF1QipMw6UpueatsXNqeUcYOb-onQKKasK2N_nFn1XKO=s1360-w1360-h1020-rw"
  },
  {
    title: "Automotive Spares",
    subtitle: "Maintenance & Repair",
    items: [
        "Vehicle Service Kits",
        "Premium Motor Oils & Fluids",
        "Filters (Air, Oil, Fuel)",
        "Car Batteries & Charging",
        "General Vehicle Accessories",
        "Workshop Tools & Hardware"
    ],
    image: "https://lh3.googleusercontent.com/p/AF1QipOU56br_o19ZIM2M1uTJWHIQ-gwTJUa4_27B9si=s1360-w1360-h1020-rw"
  }
];

export const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-orange font-bold tracking-wide uppercase text-sm">Our Inventory</h2>
          <h3 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Premium Products in Stock
          </h3>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            We stock high-quality brands to ensure your projects stand the test of time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {categories.map((category, index) => (
            <div key={index} className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-brand-black/20 z-10"></div>
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-1">{category.subtitle}</h4>
                  <h3 className="text-2xl font-bold text-brand-black">{category.title}</h3>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <a 
                  href="#contact" 
                  className="w-full block text-center bg-gray-50 text-brand-black font-bold py-3 px-4 rounded-lg border border-gray-200 hover:bg-brand-orange hover:text-white hover:border-transparent transition-colors"
                >
                  Check Availability
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};