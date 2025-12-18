
import React, { useState, useRef } from 'react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onCompareToggle: (car: Car) => void;
  isComparing: boolean;
}

const CarCard: React.FC<CarCardProps> = ({ car, onCompareToggle, isComparing }) => {
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        // Autoplay might be blocked by some browsers if not muted (though it is muted)
        console.debug("Video play interaction handled:", err);
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className="group relative bg-[#0d0d0d] rounded-2xl overflow-hidden border border-white/5 hover:border-amber-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] flex flex-col h-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Badge */}
      <div className="absolute top-4 left-4 z-20 flex gap-2 pointer-events-none">
        {car.featured && (
          <span className="bg-amber-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">FEATURED</span>
        )}
        <span className="bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter border border-white/20">
          {car.category}
        </span>
      </div>

      {/* Comparison Toggle */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onCompareToggle(car);
        }}
        className={`absolute top-4 right-4 z-20 p-2 rounded-full border transition-all duration-300 ${isComparing ? 'bg-amber-500 border-amber-500 text-black scale-110' : 'bg-black/50 border-white/20 text-white hover:bg-white/10'}`}
        title={isComparing ? "Remove from comparison" : "Add to comparison"}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isComparing ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          )}
        </svg>
      </button>

      {/* Media Area */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black shrink-0">
        {/* Static Image */}
        <img 
          src={car.image} 
          alt={`${car.make} ${car.model}`}
          className={`w-full h-full object-cover transition-all duration-700 ${isHovering && car.video ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}
        />
        
        {/* Video Preview */}
        {car.video && (
          <video
            ref={videoRef}
            src={car.video}
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-60 pointer-events-none" />
        
        {/* Play Icon Indicator - Shows up when video is available but not playing */}
        {car.video && !isHovering && (
          <div className="absolute bottom-4 right-4 text-white/40 group-hover:text-amber-500 transition-colors pointer-events-none">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{car.make}</p>
            <h3 className="text-2xl font-black text-white">{car.model}</h3>
          </div>
          <p className="text-xl font-bold text-amber-500">${car.price.toLocaleString()}</p>
        </div>

        <p className="text-sm text-gray-400 line-clamp-2 mb-6 h-10 flex-grow">
          {car.description}
        </p>

        <div className="grid grid-cols-3 gap-2 mb-6 border-y border-white/5 py-4">
          <div className="text-center">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Power</p>
            <p className="text-sm font-bold text-white">{car.specs.horsepower} HP</p>
          </div>
          <div className="text-center border-x border-white/5">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">0-60</p>
            <p className="text-sm font-bold text-white">{car.specs.acceleration}</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Speed</p>
            <p className="text-sm font-bold text-white">{car.specs.topSpeed} MPH</p>
          </div>
        </div>

        <button className="w-full bg-white/5 group-hover:bg-amber-500 group-hover:text-black text-white font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
          VIEW DETAILS
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CarCard;
