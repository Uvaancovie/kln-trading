import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center text-white font-bold">
            K
            </div>
            <span className="text-white font-bold text-xl">KLN TRADING</span>
        </div>
        <p className="text-gray-500 text-sm text-center md:text-right">
          © {new Date().getFullYear()} KLN Trading. All rights reserved. <br/>
          Located in eMkhomazi, South Africa.
        </p>
      </div>
    </footer>
  );
};