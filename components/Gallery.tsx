import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  "https://lh3.googleusercontent.com/p/AF1QipOU56br_o19ZIM2M1uTJWHIQ-gwTJUa4_27B9si=s1360-w1360-h1020-rw",
  "https://lh3.googleusercontent.com/p/AF1QipNvATBqvR9iwPOEUaLV-y12vT1lEYYEeE22X6pz=s1360-w1360-h1020-rw",
  "https://lh3.googleusercontent.com/p/AF1QipNHBfTQn8bPYmgh8X0gEkZG3Qz6u05skBdzmL5w=s1360-w1360-h1020-rw",
  "https://lh3.googleusercontent.com/p/AF1QipMw6UpueatsXNqeUcYOb-onQKKasK2N_nFn1XKO=s1360-w1360-h1020-rw",
  "https://lh3.googleusercontent.com/p/AF1QipNrnKkhQSmkO_7aM9d3BiJdjlIWR_zZED6o3MFw=s1360-w1360-h1020-rw",
  "https://lh3.googleusercontent.com/p/AF1QipNU9vEeZntt-kLO2rIpU73dKJ4VHYFSAoHfiQOr=s1360-w1360-h1020-rw"
];

export const Gallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  return (
    <section id="gallery" className="py-20 bg-white border-t border-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-orange font-bold tracking-wide uppercase">Our Showroom</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            See Our Products in Stock
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Browse our well-organized shelves and wide range of inventory.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative group">
          {/* Main Image Container */}
          <div className="w-full h-[300px] sm:h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl relative bg-gray-100">
             <img 
               src={images[currentIndex]} 
               alt={`Gallery slide ${currentIndex + 1}`}
               className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
             />
             <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/90 hover:bg-brand-orange hover:text-white text-brand-black p-3 rounded-full shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-orange backdrop-blur-sm"
            aria-label="Previous slide"
          >
            <ChevronLeft size={28} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/90 hover:bg-brand-orange hover:text-white text-brand-black p-3 rounded-full shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-orange backdrop-blur-sm"
             aria-label="Next slide"
          >
            <ChevronRight size={28} />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 gap-3">
            {images.map((_, slideIndex) => (
              <button
                key={slideIndex}
                onClick={() => goToSlide(slideIndex)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  currentIndex === slideIndex 
                    ? 'bg-brand-orange w-10' 
                    : 'bg-gray-300 w-3 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${slideIndex + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};