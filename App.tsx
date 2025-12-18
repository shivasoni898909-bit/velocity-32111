
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarCard from './components/CarCard';
import FeaturedCarousel from './components/FeaturedCarousel';
import TestimonialSlider from './components/TestimonialSlider';
import FinanceCalculator from './components/FinanceCalculator';
import ComparisonModal from './components/ComparisonModal';
import { CARS } from './constants';
import { Car, CarCategory, FilterState } from './types';
import { getAIRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [filter, setFilter] = useState<FilterState>({
    category: 'All',
    minPrice: 0,
    maxPrice: 500000,
    search: ''
  });

  const [compareList, setCompareList] = useState<Car[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [userRequest, setUserRequest] = useState('');
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const featuredCars = useMemo(() => {
    return CARS.filter(car => car.featured);
  }, []);

  const filteredCars = useMemo(() => {
    return CARS.filter(car => {
      const matchCategory = filter.category === 'All' || car.category === filter.category;
      const matchPrice = car.price >= filter.minPrice && car.price <= filter.maxPrice;
      const matchSearch = car.model.toLowerCase().includes(filter.search.toLowerCase()) || 
                          car.make.toLowerCase().includes(filter.search.toLowerCase());
      return matchCategory && matchPrice && matchSearch;
    });
  }, [filter]);

  const handleToggleCompare = (car: Car) => {
    setCompareList(prev => {
      const exists = prev.find(c => c.id === car.id);
      if (exists) return prev.filter(c => c.id !== car.id);
      if (prev.length >= 3) {
        alert("Maximum 3 cars for comparison");
        return prev;
      }
      return [...prev, car];
    });
  };

  const handleAskAI = async () => {
    if (!userRequest.trim()) return;
    setIsAiLoading(true);
    const recommendation = await getAIRecommendation(userRequest, CARS);
    setAiMessage(recommendation);
    setIsAiLoading(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#0a0a0a] text-gray-300">
        <Navbar />
        
        <Hero />

        {/* Featured Section Carousel */}
        <FeaturedCarousel 
          cars={featuredCars} 
          onCompareToggle={handleToggleCompare} 
          compareList={compareList} 
        />

        {/* AI Concierge Section */}
        <section className="py-20 bg-[#0d0d0d] border-y border-white/5">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-amber-500/10 to-transparent p-1 rounded-3xl">
              <div className="bg-black/80 backdrop-blur-xl p-8 rounded-3xl border border-amber-500/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center animate-pulse">
                    <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" /></svg>
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-white uppercase tracking-widest">AI Concierge</h2>
                    <p className="text-xs text-amber-500 font-bold tracking-widest">PERSONALIZED RECOMMENDATIONS</p>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text" 
                    placeholder="Tell me what you're looking for... (e.g., 'A fast electric SUV for weekend trips')"
                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white placeholder:text-gray-600"
                    value={userRequest}
                    onChange={(e) => setUserRequest(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                  />
                  <button 
                    onClick={handleAskAI}
                    disabled={isAiLoading}
                    className="bg-amber-500 hover:bg-amber-600 disabled:bg-amber-900 text-black font-black px-8 py-4 rounded-2xl transition-all uppercase tracking-widest text-sm"
                  >
                    {isAiLoading ? 'THINKING...' : 'GET ADVICE'}
                  </button>
                </div>

                {aiMessage && (
                  <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10 animate-fade-in">
                    <p className="text-gray-300 italic leading-relaxed text-lg">"{aiMessage}"</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Inventory Section */}
        <section id="inventory" className="py-24">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
              <div>
                <span className="text-amber-500 font-bold tracking-widest text-xs uppercase">Curated Collection</span>
                <h2 className="text-5xl font-black text-white mt-2 leading-none uppercase tracking-tighter">Our <span className="text-gray-500">Inventory</span></h2>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {['All', ...Object.values(CarCategory)].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setFilter(prev => ({ ...prev, category: cat as any }))}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${filter.category === cat ? 'bg-amber-500 border-amber-500 text-black' : 'bg-transparent border-white/20 text-white hover:bg-white/5'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Sub-bar */}
            <div className="grid md:grid-cols-3 gap-6 mb-12 bg-white/5 p-6 rounded-2xl border border-white/5">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search models..." 
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-12 py-3 focus:outline-none focus:border-amber-500"
                  value={filter.search}
                  onChange={(e) => setFilter(prev => ({ ...prev, search: e.target.value }))}
                />
                <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-gray-500 uppercase">Max Price: ${filter.maxPrice.toLocaleString()}</span>
                <input 
                  type="range" min="30000" max="500000" step="5000"
                  value={filter.maxPrice}
                  onChange={(e) => setFilter(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                  className="flex-1 accent-amber-500 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div className="flex justify-end">
                <button 
                  onClick={() => setFilter({ category: 'All', minPrice: 0, maxPrice: 500000, search: '' })}
                  className="text-amber-500 font-bold text-sm uppercase tracking-widest hover:text-amber-400"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCars.map(car => (
                  <CarCard 
                    key={car.id} 
                    car={car} 
                    onCompareToggle={handleToggleCompare}
                    isComparing={!!compareList.find(c => c.id === car.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <div className="text-gray-600 text-6xl mb-4 italic font-serif">Empty Road</div>
                <p className="text-gray-400">No vehicles match your refined criteria.</p>
              </div>
            )}
          </div>
        </section>

        {/* Finance and Comparison Floating UI */}
        <section id="services" className="py-24 bg-[#080808]">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <FinanceCalculator />
            </div>
          </div>
        </section>

        <TestimonialSlider />

        {/* Contact Form Section */}
        <section id="contact" className="py-24 border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-5xl font-black text-white leading-tight mb-8 uppercase tracking-tighter">
                  Let's Begin Your <br />
                  <span className="text-amber-500">Journey</span>
                </h2>
                <p className="text-gray-400 text-xl mb-12 leading-relaxed">
                  Our private advisors are ready to curate your acquisition. Whether you seek performance, luxury, or a bespoke combination, Velocity Elite provides white-glove service.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-6 p-4 rounded-xl hover:bg-white/5 transition-colors group">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone</p>
                      <p className="text-white font-bold text-lg">+1 (800) VELOCITY</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 p-4 rounded-xl hover:bg-white/5 transition-colors group">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Showroom</p>
                      <p className="text-white font-bold text-lg">90210 Beverly Hills, CA</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#111] p-10 rounded-3xl border border-white/5">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">First Name</label>
                      <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Last Name</label>
                      <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                    <input type="email" className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Desired Model</label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white appearance-none">
                      <option>Select a model...</option>
                      {CARS.map(car => <option key={car.id}>{car.make} {car.model}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Message</label>
                    <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white" placeholder="Tell us about your requirements..."></textarea>
                  </div>
                  <button className="w-full bg-amber-500 hover:bg-amber-600 text-black font-black py-5 rounded-2xl transition-all uppercase tracking-widest">
                    SEND INQUIRY
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 bg-black border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-amber-500 rounded-sm transform rotate-45 flex items-center justify-center">
                  <div className="w-5 h-5 bg-black rounded-sm"></div>
                </div>
                <span className="text-3xl font-black tracking-tighter text-white">VELOCITY<span className="text-amber-500">ELITE</span></span>
              </div>
              
              <div className="flex gap-12 text-sm font-bold tracking-widest text-gray-500">
                <a href="#" className="hover:text-amber-500 transition-colors">INSTAGRAM</a>
                <a href="#" className="hover:text-amber-500 transition-colors">YOUTUBE</a>
                <a href="#" className="hover:text-amber-500 transition-colors">LINKEDIN</a>
              </div>
              
              <div className="text-gray-600 text-xs font-medium tracking-widest">
                © 2024 VELOCITY ELITE MOTOR GROUP. ALL RIGHTS RESERVED.
              </div>
            </div>
          </div>
        </footer>

        {/* Floating Compare Bar */}
        {compareList.length > 0 && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[90] bg-black/90 backdrop-blur-xl border border-white/10 px-8 py-4 rounded-3xl flex items-center gap-8 shadow-2xl animate-fade-in">
            <div className="flex -space-x-3">
              {compareList.map(car => (
                <img key={car.id} src={car.image} className="w-12 h-12 rounded-full border-2 border-black object-cover" title={car.model} />
              ))}
            </div>
            <div className="text-sm font-bold text-white">
              {compareList.length} Cars in comparison
            </div>
            <button 
              onClick={() => setShowComparison(true)}
              className="bg-amber-500 text-black px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest hover:bg-amber-600 transition-all"
            >
              COMPARE NOW
            </button>
            <button onClick={() => setCompareList([])} className="text-gray-500 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        )}

        {/* Modal for side-by-side comparison */}
        {showComparison && <ComparisonModal cars={compareList} onClose={() => setShowComparison(false)} />}
      </div>
    </Router>
  );
};

export default App;
