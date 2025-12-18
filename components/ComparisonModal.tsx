
import React from 'react';
import { Car } from '../types';

interface ComparisonModalProps {
  cars: Car[];
  onClose: () => void;
}

const ComparisonModal: React.FC<ComparisonModalProps> = ({ cars, onClose }) => {
  if (cars.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4">
      <div className="bg-[#111] w-full max-w-6xl rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold">Comparison Matrix</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="p-6 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr>
                <th className="py-4 border-b border-white/5">Spec / Feature</th>
                {cars.map(car => (
                  <th key={car.id} className="py-4 px-4 border-b border-white/5 text-amber-500 font-bold text-center">
                    {car.make} {car.model}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr>
                <td className="py-4 font-semibold text-gray-400">Price</td>
                {cars.map(car => <td key={car.id} className="py-4 px-4 text-center">${car.price.toLocaleString()}</td>)}
              </tr>
              <tr>
                <td className="py-4 font-semibold text-gray-400">Horsepower</td>
                {cars.map(car => <td key={car.id} className="py-4 px-4 text-center">{car.specs.horsepower} HP</td>)}
              </tr>
              <tr>
                <td className="py-4 font-semibold text-gray-400">0-60 MPH</td>
                {cars.map(car => <td key={car.id} className="py-4 px-4 text-center">{car.specs.acceleration}</td>)}
              </tr>
              <tr>
                <td className="py-4 font-semibold text-gray-400">Top Speed</td>
                {cars.map(car => <td key={car.id} className="py-4 px-4 text-center">{car.specs.topSpeed} MPH</td>)}
              </tr>
              <tr>
                <td className="py-4 font-semibold text-gray-400">Seating</td>
                {cars.map(car => <td key={car.id} className="py-4 px-4 text-center">{car.specs.seating} Adults</td>)}
              </tr>
              {cars.some(c => c.specs.range) && (
                <tr>
                  <td className="py-4 font-semibold text-gray-400">Range (Electric)</td>
                  {cars.map(car => <td key={car.id} className="py-4 px-4 text-center">{car.specs.range ? `${car.specs.range} Miles` : 'N/A'}</td>)}
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 bg-amber-500/5 flex justify-end gap-4">
          <button onClick={onClose} className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors">Close View</button>
          <button className="px-8 py-2 rounded-full bg-amber-500 text-black font-bold hover:bg-amber-600 transition-colors">Inquire Now</button>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;
