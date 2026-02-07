import React from 'react';

const Payout = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center justify-center">
      <div className="text-center max-w-md">
        <div className="bg-blue-100 p-4 rounded-full inline-block mb-4">
           <span className="text-4xl">💸</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Payout Management</h1>
        <p className="text-gray-500">Manage bank transfers and payment gateways here.</p>
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm">
          Coming Soon in v2.0
        </div>
      </div>
    </div>
  );
};

export default Payout;