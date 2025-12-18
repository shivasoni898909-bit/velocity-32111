
import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialSlider: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-16 uppercase tracking-tighter">Voices of <span className="text-amber-500">Velocity</span></h2>
          
          <div className="relative h-[300px]">
            {TESTIMONIALS.map((t, idx) => (
              <div 
                key={t.id}
                className={`absolute inset-0 transition-all duration-700 flex flex-col items-center transform ${idx === active ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
              >
                <img src={t.avatar} alt={t.name} className="w-20 h-20 rounded-full border-2 border-amber-500 p-1 mb-6" />
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <p className="text-2xl italic font-serif leading-relaxed text-gray-300 mb-6">"{t.content}"</p>
                <h4 className="font-bold text-lg text-white">{t.name}</h4>
                <p className="text-amber-500 text-sm uppercase tracking-widest">{t.role}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={() => setActive(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
              className="p-3 rounded-full bg-white/5 hover:bg-amber-500 hover:text-black transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button 
              onClick={() => setActive(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))}
              className="p-3 rounded-full bg-white/5 hover:bg-amber-500 hover:text-black transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;
