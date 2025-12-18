
import React from 'react';
import { Car } from '../types';
import CarCard from './CarCard';

interface FeaturedCarouselProps {
  cars: Car[];
  onCompareToggle: (car: Car) => void;
  compareList: Car[];
}

const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ cars, onCompareToggle, compareList }) => {
  if (cars.length === 0) return null;

  return (
    <section className="py-24 bg-gradient-to-b from-black to-[#0d0d0d] overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <span className="text-amber-500 font-bold tracking-[0.3em] text-xs mb-2 block uppercase">Exclusive Selection</span>
          <h2 className="text-5xl font-black text-white leading-none uppercase tracking-tighter">
            Featured <span className="text-gray-500">Masterpieces</span>
          </h2>
        </div>
        <div className="hidden md:flex gap-2">
          <div className="w-12 h-1 bg-amber-500 rounded-full"></div>
          <div className="w-4 h-1 bg-white/10 rounded-full"></div>
          <div className="w-4 h-1 bg-white/10 rounded-full"></div>
        </div>
      </div>

      <div className="relative group">
        {/* Carousel Container */}
        <div className="flex gap-8 overflow-x-auto pb-12 px-[5vw] scrollbar-hide snap-x snap-mandatory no-scrollbar"
             style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {cars.map((car) => (
            <div key={car.id} className="min-w-[320px] md:min-w-[420px] snap-center">
              <div className="relative">
                {/* Extra distinct badge for carousel */}
                <div className="absolute -top-3 -left-3 z-30 bg-white text-black text-[9px] font-black px-4 py-1.5 rounded-full shadow-2xl rotate-[-5deg] border-2 border-amber-500 uppercase tracking-widest">
                  Elite Collection
                </div>
                <CarCard 
                  car={car} 
                  onCompareToggle={onCompareToggle} 
                  isComparing={!!compareList.find(c => c.id === car.id)} 
                />
              </div>
            </div>
          ))}
          {/* Spacer for end of scroll */}
          <div className="min-w-[5vw] h-1"></div>
        </div>

        {/* Scroll Indicators (Visual only) */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0d0d0d] to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      
      <div className="container mx-auto px-6 text-right">
        <p className="text-gray-600 text-xs font-bold uppercase tracking-[0.2em]">Swipe to explore limited editions</p>
      </div>
    </section>
  );
};

export default FeaturedCarousel;
