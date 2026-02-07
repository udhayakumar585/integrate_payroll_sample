import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { Download } from 'lucide-react';

// Option A: If DataContext is in src/contexts/
import { useData } from '../../contexts/DataContext';

// Option B: If DataContext is in src/contexts/DataContext.jsx
import { useData } from '../../contexts/DataContext';

// Option C: If DataContext is in the same directory
// import { useData } from './DataContext';

// Option D: If you haven't created DataContext yet, remove it temporarily
// const useData = () => ({ settings: { currency: 'USD' } });

const PayrollCharts = () => {
  // Get settings for currency
  const { settings } = useData();
  
  const getCurrencySymbol = (code) => {
    if (code === 'EUR') return '€';
    if (code === 'GBP') return '£';
    if (code === 'INR') return '₹';
    return '$';
  };
  const symbol = getCurrencySymbol(settings?.currency || 'USD');

  const salaryData = [
    { name: 'Engineering', value: 450000 },
    { name: 'Sales', value: 320000 },
    { name: 'HR', value: 150000 },
    { name: 'Marketing', value: 210000 },
  ];

  const trendData = [
    { month: 'Aug', payroll: 42000 },
    { month: 'Sep', payroll: 43500 },
    { month: 'Oct', payroll: 45000 },
    { month: 'Nov', payroll: 44200 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-96">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-gray-700">Salary Distribution</h3>
          <button title="Export"><Download size={18} className="text-gray-400" /></button>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <PieChart>
            <Pie data={salaryData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value">
              {salaryData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            {/* DYNAMIC SYMBOL IN TOOLTIP */}
            <Tooltip formatter={(value) => `${symbol}${value.toLocaleString()}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-96">
        <h3 className="font-semibold text-gray-700 mb-6">Payroll Trends</h3>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis />
            {/* DYNAMIC SYMBOL IN TOOLTIP */}
            <Tooltip formatter={(value) => `${symbol}${value.toLocaleString()}`} />
            <Bar dataKey="payroll" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PayrollCharts;