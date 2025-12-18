
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10" />
      
      {/* Background Media Placeholder (simulating video background) */}
      <img 
        src="https://images.unsplash.com/photo-1542362567-b05503f3f5f4?q=80&w=2000" 
        alt="Background Sports Car" 
        className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
      />

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl animate-fade-in">
          <span className="text-amber-500 font-bold tracking-[0.3em] text-sm mb-4 block">DEFINING THE FUTURE</span>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-tight mb-6">
            DRIVE THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">EXTRAORDINARY</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-xl">
            Experience the pinnacle of automotive engineering. Velocity Elite curates the world's most exclusive performance and luxury vehicles.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#inventory" className="bg-amber-500 hover:bg-amber-600 text-black px-10 py-4 rounded-full font-bold transition-all transform hover:translate-y-[-2px] shadow-lg shadow-amber-500/20">
              EXPLORE FLEET
            </a>
            <button className="border border-white/30 hover:bg-white hover:text-black text-white px-10 py-4 rounded-full font-bold transition-all transform hover:translate-y-[-2px]">
              VIEW SPECIALS
            </button>
          </div>
        </div>
      </div>

      {/* Floating Specs */}
      <div className="absolute bottom-10 right-10 hidden lg:flex gap-12 z-20 animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <div>
          <p className="text-amber-500 font-bold text-2xl">0-60</p>
          <p className="text-gray-400 text-sm">IN 2.1 SECONDS</p>
        </div>
        <div>
          <p className="text-amber-500 font-bold text-2xl">750+</p>
          <p className="text-gray-400 text-sm">HORSEPOWER</p>
        </div>
        <div>
          <p className="text-amber-500 font-bold text-2xl">215</p>
          <p className="text-gray-400 text-sm">TOP SPEED MPH</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
