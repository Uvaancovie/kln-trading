import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Send, MessageCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Updated to the specific WhatsApp number provided
    const phoneNumber = "27629602263";
    const text = `Hello KLN Trading, my name is ${formData.name}. ${formData.message}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="bg-brand-black text-white py-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info Side */}
          <div>
            <h2 className="text-3xl font-black mb-8">Visit Us Today</h2>
            <p className="text-gray-400 mb-12 text-lg">
              We are conveniently located in Allys Center. Stop by for friendly service and great prices.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start">
                <MapPin className="h-8 w-8 text-brand-orange mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-xl font-bold">Address</h3>
                  <p className="text-gray-300 mt-1">
                    Shop 3, Allys Center,<br/>
                    2 Calendula Ave, Roseneath,<br/>
                    eMkhomazi, 4170
                  </p>
                  <a 
                    href="https://www.google.com/maps/dir/?api=1&destination=Shop+3+Allys+Center+2+Calendula+Ave+Roseneath+eMkhomazi+4170" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center mt-3 text-brand-orange hover:text-white transition-colors text-sm font-semibold"
                  >
                    <Navigation className="w-4 h-4 mr-1" />
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="h-8 w-8 text-brand-orange mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-xl font-bold">Contact Us</h3>
                  <p className="text-gray-300 mt-1">
                    <span className="text-gray-500 w-20 inline-block">Call:</span> 078 156 5444
                  </p>
                  <p className="text-gray-300 mt-1">
                     <span className="text-gray-500 w-20 inline-block">WhatsApp:</span> +27 62 960 2263
                  </p>
                  <p className="text-sm text-gray-500 mt-2">Send us a message for instant stock checks.</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="h-8 w-8 text-brand-orange mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-xl font-bold">Business Hours</h3>
                  <p className="text-gray-300 mt-1">Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p className="text-gray-300">Saturday: 8:00 AM - 1:00 PM</p>
                  <p className="text-gray-500 text-sm mt-1">Closed Sundays & Public Holidays</p>
                </div>
              </div>
            </div>
            
             {/* WhatsApp Form */}
             <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MessageCircle className="text-green-500" />
                  Quick Enquiry
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Your Name</label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                    <textarea 
                      id="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                      placeholder="Do you have 20mm copper pipes in stock?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Send via WhatsApp
                  </button>
                </form>
             </div>
          </div>

          <div className="h-full flex flex-col gap-4">
             {/* Real store image used as map visual/cover */}
            <div className="bg-gray-800 rounded-2xl p-2 h-96 lg:h-full overflow-hidden relative group shadow-2xl">
               <div className="absolute inset-0 flex items-center justify-center bg-gray-700">
                  <img 
                      src="https://lh3.googleusercontent.com/p/AF1QipNU9vEeZntt-kLO2rIpU73dKJ4VHYFSAoHfiQOr=s1360-w1360-h1020-rw" 
                      alt="KLN Trading Shop Counter" 
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-60 transition-opacity"
                  />
                   <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <MapPin className="w-16 h-16 text-brand-orange mb-4 drop-shadow-lg" />
                      <h3 className="text-2xl font-bold mb-6 text-white drop-shadow-md">Find Us at Allys Center</h3>
                      <a 
                          href="https://www.google.com/maps/dir/?api=1&destination=Shop+3+Allys+Center+2+Calendula+Ave+Roseneath+eMkhomazi+4170"
                          target="_blank"
                          rel="noreferrer"
                          className="bg-brand-orange text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-brand-orange transition-all transform hover:scale-105 shadow-xl flex items-center gap-2"
                      >
                          <Navigation size={20} />
                          Open Google Maps
                      </a>
                   </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};