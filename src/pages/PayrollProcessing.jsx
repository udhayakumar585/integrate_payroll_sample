import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { FaFileInvoiceDollar, FaPrint, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const PayrollProcessing = () => {
  const navigate = useNavigate();
  const { employees, runPayroll, settings } = useData();
  const [showPayslip, setShowPayslip] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState(null);
  
  // 1. Get Currency Symbol Helper
  const getCurrencySymbol = (code) => {
    if (code === 'EUR') return '€';
    if (code === 'GBP') return '£';
    if (code === 'INR') return '₹';
    return '$';
  };

  const currencyCode = settings?.currency || 'USD';
  const symbol = getCurrencySymbol(currencyCode);

  const totalCost = employees.filter(e => e.status === 'Active').reduce((sum, e) => sum + Number(e.salary), 0);

  const handlePrint = () => {
    const content = document.getElementById('payslip-modal').innerHTML;
    const original = document.body.innerHTML;
    document.body.innerHTML = content;
    window.print();
    document.body.innerHTML = original;
    window.location.reload();
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
           <button onClick={() => navigate('/')} className="mb-2 flex items-center gap-2 text-gray-500 hover:text-gray-800">
             <FaArrowLeft /> Back
           </button>
           <h1 className="text-2xl font-bold text-gray-900">Process Payroll</h1>
           <p className="text-gray-500">Period: {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200 text-right">
           <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Total Cost ({currencyCode})</p>
           {/* DYNAMIC SYMBOL */}
           <p className="text-2xl font-bold text-green-600">{symbol}{totalCost.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b text-sm font-semibold text-gray-600"><tr><th className="p-4">Employee</th><th className="p-4">Gross</th><th className="p-4">Tax (10%)</th><th className="p-4">Net Pay</th><th className="p-4 text-right">Slip</th></tr></thead>
          <tbody>
            {employees.filter(e => e.status === 'Active').map(emp => (
              <tr key={emp.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{emp.name}</td>
                {/* DYNAMIC SYMBOLS */}
                <td className="p-4">{symbol}{Number(emp.salary).toLocaleString()}</td>
                <td className="p-4 text-red-500">-{symbol}{(emp.salary*0.1).toLocaleString()}</td>
                <td className="p-4 font-bold text-green-700">{symbol}{(emp.salary*0.9).toLocaleString()}</td>
                <td className="p-4 text-right"><button onClick={() => {setSelectedEmp(emp); setShowPayslip(true);}} className="text-blue-600 hover:underline text-sm font-medium">View Slip</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end">
        <button 
            onClick={() => {runPayroll(); alert('Payroll Finalized successfully!');}} 
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-green-700 shadow-md transition-all"
        >
            <FaCheckCircle /> Finalize & Disburse
        </button>
      </div>

      {showPayslip && selectedEmp && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-lg w-[600px] shadow-2xl" id="payslip-modal">
            <div className="text-center border-b-2 border-gray-900 pb-4 mb-6">
                <h2 className="text-3xl font-bold tracking-widest text-gray-900">PAYSLIP</h2>
                <p className="text-gray-500 tracking-wide uppercase text-sm">{settings?.companyName || 'PayrollPro Inc.'}</p>
            </div>
            <div className="flex justify-between mb-8">
              <div><p className="text-xs text-gray-500 uppercase font-bold">Employee</p><p className="font-bold text-lg">{selectedEmp.name}</p><p className="text-sm text-gray-600">{selectedEmp.role}</p></div>
              <div className="text-right"><p className="text-xs text-gray-500 uppercase font-bold">Pay Date</p><p className="font-bold">{new Date().toLocaleDateString()}</p></div>
            </div>
            <table className="w-full mb-8">
              <tbody>
                {/* DYNAMIC SYMBOLS IN PAYSLIP */}
                <tr className="border-b bg-gray-50"><td className="p-3 font-medium">Basic Salary</td><td className="p-3 text-right font-medium">{symbol}{Number(selectedEmp.salary).toLocaleString()}</td></tr>
                <tr className="border-b text-red-600"><td className="p-3">Tax Deduction (10%)</td><td className="p-3 text-right">-{symbol}{(selectedEmp.salary*0.1).toLocaleString()}</td></tr>
                <tr className="font-bold text-xl bg-gray-900 text-white"><td className="p-4">NET PAY</td><td className="p-4 text-right">{symbol}{(selectedEmp.salary*0.9).toLocaleString()}</td></tr>
              </tbody>
            </table>
            <div className="flex justify-end gap-3 no-print">
              <button onClick={() => setShowPayslip(false)} className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">Close</button>
              <button onClick={handlePrint} className="px-4 py-2 bg-blue-800 text-white rounded flex items-center gap-2 hover:bg-blue-900 transition-colors"><FaPrint size={16}/> Print PDF</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PayrollProcessing;