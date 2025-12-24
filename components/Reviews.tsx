import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  {
    author: "Covie Beatz",
    rating: 5,
    text: "Incredible service. I didn't have to wait long for someone to serve me and find exactly what house appliances I need for renovations. I highly reccomend for anyone customers in the south coast vicinity."
  },
  {
    author: "Clayton Dupreez",
    rating: 5,
    text: "Good customer service. Well priced for high quality products. Very neat layout of the store."
  },
  {
    author: "Valued Customer",
    rating: 5,
    text: "Great customer service! Love how neat everything is in store. Good quality products at affordable prices? It’s a YES from me!"
  }
];

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-brand-gray scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-orange font-bold tracking-wide uppercase">Testimonials</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Our Community
          </p>
          <div className="flex justify-center items-center mt-4 space-x-2">
             <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-brand-orange fill-current" />
                ))}
             </div>
             <span className="text-gray-600 font-medium">5.0 Average on Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg relative hover:shadow-xl transition-shadow duration-300">
              <Quote className="absolute top-6 right-6 text-brand-orange/10 w-12 h-12 fill-current" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-brand-orange fill-current" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-6 relative z-10 leading-relaxed min-h-[80px]">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-brand-black font-bold text-lg">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{review.author}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Google Review
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};