
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-500 rounded-sm transform rotate-45 flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-sm"></div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">VELOCITY<span className="text-amber-500">ELITE</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-widest">
          <a href="#home" className="hover:text-amber-500 transition-colors">HOME</a>
          <a href="#inventory" className="hover:text-amber-500 transition-colors">INVENTORY</a>
          <a href="#services" className="hover:text-amber-500 transition-colors">SERVICES</a>
          <a href="#contact" className="hover:text-amber-500 transition-colors">CONTACT</a>
        </div>

        <button className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-6 py-2 rounded-full text-sm transition-all transform hover:scale-105">
          BOOK TEST DRIVE
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
