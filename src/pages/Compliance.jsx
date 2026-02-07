import React from 'react';

const Compliance = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen flex flex-col items-center justify-center text-center">
       <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 max-w-lg">
         <h1 className="text-3xl font-bold text-gray-800 mb-4">Compliance Dashboard</h1>
         <div className="w-20 h-1 bg-green-500 mx-auto mb-6 rounded-full"></div>
         <p className="text-gray-600 mb-8">Tax filings, PF calculations, and legal compliance tools will appear here.</p>
         <button className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
            Run Compliance Check
         </button>
       </div>
    </div>
  );
};

export default Compliance;