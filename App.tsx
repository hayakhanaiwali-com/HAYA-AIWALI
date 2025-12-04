import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LaptopCard from './components/LaptopCard';
import AIAssistant from './components/AIAssistant';
import { ViewState } from './types';
import { laptops } from './services/mockData';
import { Facebook, Instagram, Twitter, Mail, SlidersHorizontal, ArrowUpDown, ChevronDown } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [cartCount, setCartCount] = useState(0); 

  // Catalog Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | 'rating'>('rating');
  const [priceRange, setPriceRange] = useState<number>(3500); // Max price

  // Filter laptops for Home Page
  const newLaptops = useMemo(() => laptops.filter(l => l.category === 'new'), []);
  const usefulLaptops = useMemo(() => laptops.filter(l => l.category === 'useful' || l.category === 'business'), []);

  // Filter logic for Catalog Page
  const filteredAndSortedLaptops = useMemo(() => {
    let result = laptops;

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter(l => l.category === selectedCategory);
    }

    // Filter by Price
    result = result.filter(l => l.price <= priceRange);

    // Sort
    if (sortOrder === 'asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, sortOrder, priceRange]);

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderHome = () => (
    <>
      <Hero onShopNow={() => handleNavigate(ViewState.CATALOG)} />
      
      {/* Featured: Useful/Best Selling */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm">Best Sellers</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-1">Useful Laptops</h2>
            <p className="text-gray-500 mt-2">Reliable machines for work, study, and everyday tasks.</p>
          </div>
          <button 
            onClick={() => handleNavigate(ViewState.CATALOG)}
            className="text-gray-500 hover:text-indigo-600 text-sm font-medium hidden sm:block"
          >
            View all &rarr;
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {usefulLaptops.slice(0, 4).map(laptop => (
            <div key={laptop.id} className="h-full">
              <LaptopCard laptop={laptop} />
            </div>
          ))}
        </div>
      </section>

      {/* Featured: New Arrivals */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm">Latest Tech</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-1">New Arrivals</h2>
              <p className="text-gray-500 mt-2">Experience the cutting edge of technology.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newLaptops.slice(0, 3).map(laptop => (
              <div key={laptop.id} className="h-full">
                 <LaptopCard laptop={laptop} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Info Section */}
      <section className="py-20 bg-indigo-900 text-white text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Why Shop at HAYA's STUDIO?</h2>
            <p className="text-indigo-200 max-w-2xl mx-auto mb-10">
            We combine premium hardware with intelligent assistance. Use Haya AI to find exactly what you need without the technical jargon confusion.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                <h3 className="font-bold text-xl mb-2">AI-Powered Advice</h3>
                <p className="text-sm text-indigo-200">Get personalized recommendations instantly.</p>
            </div>
            <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                <h3 className="font-bold text-xl mb-2">Curated Selection</h3>
                <p className="text-sm text-indigo-200">Only the most useful and high-quality laptops.</p>
            </div>
            <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                <h3 className="font-bold text-xl mb-2">Best Prices</h3>
                <p className="text-sm text-indigo-200">Competitive pricing on all top brands.</p>
            </div>
            </div>
        </div>
      </section>
    </>
  );

  const renderCatalog = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Laptop Catalog</h2>
          <p className="text-gray-500 mt-1">Found {filteredAndSortedLaptops.length} devices</p>
        </div>
        
        {/* Mobile Filters Toggle could go here */}
      </div>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
            {/* Category Filter */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Categories
                </h3>
                <div className="space-y-2">
                    {['all', 'new', 'useful', 'gaming', 'business'].map(cat => (
                        <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                            <input 
                                type="radio" 
                                name="category" 
                                checked={selectedCategory === cat}
                                onChange={() => setSelectedCategory(cat)}
                                className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                            />
                            <span className="text-gray-600 capitalize group-hover:text-indigo-600 transition-colors">
                                {cat === 'all' ? 'All Laptops' : cat + ' Laptops'}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Filter */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Max Price: ${priceRange}</h3>
                <input 
                    type="range" 
                    min="500" 
                    max="4000" 
                    step="100"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>$500</span>
                    <span>$4000+</span>
                </div>
            </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
            {/* Sorting Toolbar */}
            <div className="flex justify-end mb-6">
                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                    <span className="text-sm text-gray-500">Sort by:</span>
                    <select 
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value as any)}
                        className="text-sm font-semibold text-gray-900 bg-transparent border-none focus:ring-0 cursor-pointer"
                    >
                        <option value="rating">Top Rated</option>
                        <option value="asc">Price: Low to High</option>
                        <option value="desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {filteredAndSortedLaptops.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredAndSortedLaptops.map(laptop => (
                    <LaptopCard key={laptop.id} laptop={laptop} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">No laptops found within this price range.</p>
                    <button 
                        onClick={() => {setPriceRange(4000); setSelectedCategory('all');}}
                        className="mt-4 text-indigo-600 font-medium hover:underline"
                    >
                        Clear Filters
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Header onNavigate={handleNavigate} cartCount={cartCount} />
      
      <main className="flex-grow">
        {currentView === ViewState.HOME ? renderHome() : renderCatalog()}
      </main>

      <AIAssistant />

      <footer className="bg-white border-t border-gray-200 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <span className="font-bold text-xl tracking-tight text-gray-900 mb-4 block">
                HAYA's <span className="text-indigo-600">STUDIO</span>
              </span>
              <p className="text-gray-500 text-sm">
                Redefining how you buy technology through intelligent conversations.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><button onClick={() => handleNavigate(ViewState.CATALOG)} className="hover:text-indigo-600">All Laptops</button></li>
                <li><button onClick={() => { handleNavigate(ViewState.CATALOG); setSelectedCategory('new'); }} className="hover:text-indigo-600">New Arrivals</button></li>
                <li><button onClick={() => { handleNavigate(ViewState.CATALOG); setSelectedCategory('useful'); }} className="hover:text-indigo-600">Useful Laptops</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-indigo-600">Contact Us</a></li>
                <li><a href="#" className="hover:text-indigo-600">FAQs</a></li>
                <li><a href="#" className="hover:text-indigo-600">Warranty</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-indigo-600"><Facebook className="w-5 h-5"/></a>
                <a href="#" className="text-gray-400 hover:text-indigo-600"><Twitter className="w-5 h-5"/></a>
                <a href="#" className="text-gray-400 hover:text-indigo-600"><Instagram className="w-5 h-5"/></a>
                <a href="#" className="text-gray-400 hover:text-indigo-600"><Mail className="w-5 h-5"/></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 text-center">
            <p className="text-gray-400 text-sm">&copy; 2024 HAYA's STUDIO. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;