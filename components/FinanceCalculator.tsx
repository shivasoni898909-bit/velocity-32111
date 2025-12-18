
import React, { useState, useEffect } from 'react';

const FinanceCalculator: React.FC = () => {
  const [price, setPrice] = useState(85000);
  const [downPayment, setDownPayment] = useState(15000);
  const [interestRate, setInterestRate] = useState(4.5);
  const [term, setTerm] = useState(60);
  const [monthly, setMonthly] = useState(0);

  useEffect(() => {
    const principal = price - downPayment;
    const rate = interestRate / 100 / 12;
    const n = term;
    
    if (rate === 0) {
      setMonthly(principal / n);
    } else {
      const payment = principal * (rate * Math.pow(1 + rate, n)) / (Math.pow(1 + rate, n) - 1);
      setMonthly(payment);
    }
  }, [price, downPayment, interestRate, term]);

  return (
    <div className="bg-[#111] p-8 rounded-2xl border border-white/5 shadow-xl">
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
        Elite Financing Estimator
      </h3>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Vehicle Price (${price.toLocaleString()})</label>
            <input 
              type="range" min="30000" max="500000" step="5000" 
              value={price} onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-amber-500 bg-gray-800 rounded-lg cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Down Payment (${downPayment.toLocaleString()})</label>
            <input 
              type="range" min="0" max={price * 0.8} step="1000" 
              value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full accent-amber-500 bg-gray-800 rounded-lg cursor-pointer"
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-400 mb-2">Rate (%)</label>
              <input 
                type="number" step="0.1" 
                value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-400 mb-2">Term (Months)</label>
              <select 
                value={term} onChange={(e) => setTerm(Number(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-amber-500"
              >
                <option value={24}>24 Months</option>
                <option value={36}>36 Months</option>
                <option value={48}>48 Months</option>
                <option value={60}>60 Months</option>
                <option value={72}>72 Months</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1a1a1a] to-black p-8 rounded-xl border border-white/5 flex flex-col justify-center items-center text-center">
          <p className="text-gray-400 uppercase tracking-widest text-xs mb-2">Estimated Monthly Payment</p>
          <p className="text-6xl font-black text-white">${Math.round(monthly).toLocaleString()}</p>
          <p className="text-amber-500 text-sm mt-4">*Based on standard luxury credit scores</p>
          <button className="mt-8 bg-amber-500 text-black font-bold px-8 py-3 rounded-full hover:bg-amber-600 transition-all">
            GET PRE-APPROVED
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinanceCalculator;
