import React from 'react';

const Loans = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center justify-center">
      <div className="text-center max-w-md">
        <div className="bg-green-100 p-4 rounded-full inline-block mb-4">
           <span className="text-4xl">🏦</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Loans & Advances</h1>
        <p className="text-gray-500">Track employee loan requests and repayment schedules.</p>
      </div>
    </div>
  );
};

export default Loans;