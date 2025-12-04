import React from 'react';
import { Laptop } from '../types';
import { Cpu, HardDrive, Monitor, ShoppingCart, Star } from 'lucide-react';

interface LaptopCardProps {
  laptop: Laptop;
}

const LaptopCard: React.FC<LaptopCardProps> = ({ laptop }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col h-full group">
      <div className="relative overflow-hidden h-48 bg-gray-200">
        <img 
          src={laptop.image} 
          alt={laptop.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 mr-1" />
          <span className="text-xs font-bold text-gray-800">{laptop.rating}</span>
        </div>
        {laptop.category === 'new' && (
           <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
             NEW ARRIVAL
           </div>
        )}
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="mb-2">
          <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">{laptop.brand}</span>
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{laptop.name}</h3>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{laptop.description}</p>
        
        <div className="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-600 bg-gray-50 p-2 rounded-lg">
          <div className="flex items-center">
            <Cpu className="w-3 h-3 mr-1.5 text-indigo-400" />
            <span className="truncate">{laptop.specs.cpu}</span>
          </div>
          <div className="flex items-center">
            <HardDrive className="w-3 h-3 mr-1.5 text-indigo-400" />
            <span className="truncate">{laptop.specs.storage}</span>
          </div>
          <div className="flex items-center col-span-2">
            <Monitor className="w-3 h-3 mr-1.5 text-indigo-400" />
            <span className="truncate">{laptop.specs.screen}</span>
          </div>
        </div>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-xl font-bold text-gray-900">${laptop.price.toLocaleString()}</span>
          <button className="bg-gray-900 hover:bg-indigo-600 text-white p-2 rounded-full transition-colors duration-300 flex items-center justify-center group-hover:w-auto">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LaptopCard;