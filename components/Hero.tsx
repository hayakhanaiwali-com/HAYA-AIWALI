import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="relative bg-gray-900 overflow-hidden">
      {/* Abstract Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 mb-10 md:mb-0 z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-900/50 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Find your perfect match with Haya AI
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Discover <span className="text-indigo-400">Useful</span> & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              New Laptops
            </span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
            Welcome to <strong>HAYA's STUDIO</strong>. We bring you the latest high-performance machines and essential productivity tools at the best prices.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onShopNow}
              className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full transition-all duration-300 shadow-lg shadow-indigo-500/30 flex items-center justify-center transform hover:scale-105"
            >
              Shop Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border border-white/20 transition-all duration-300">
              Explore Collection
            </button>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 relative z-10 flex justify-center perspective-1000">
           <img 
             src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=1000" 
             alt="Premium Laptop" 
             className="relative rounded-xl shadow-2xl transform md:rotate-y-12 hover:rotate-y-0 transition-transform duration-700 border-4 border-white/10 max-w-full md:max-w-lg"
           />
        </div>
      </div>
    </div>
  );
};

export default Hero;