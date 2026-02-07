import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, DollarSign, AlertCircle, RefreshCw, ArrowUp, ArrowDown } from 'lucide-react';

const SummaryCards = ({ metrics, onRefresh, loading }) => {
  const navigate = useNavigate();

  const cards = [
    {
      id: 'total_emp',
      title: 'Total Employees',
      value: metrics.totalEmployees || 0,
      trend: '+5% this month',
      trendUp: true,
      icon: <Users size={24} color="#2563eb" />,
      path: '/employees',
      color: 'border-l-4 border-blue-600'
    },
    {
      id: 'active_payroll',
      title: 'Active Payroll',
      value: metrics.activePayrollCount || 0,
      trend: 'Processing',
      trendUp: true,
      icon: <DollarSign size={24} color="#16a34a" />,
      path: '/payroll',
      color: 'border-l-4 border-green-600'
    },
    {
      id: 'pending_tasks',
      title: 'Pending Approvals',
      value: metrics.pendingTasks || 0,
      trend: 'Urgent',
      trendUp: false,
      icon: <AlertCircle size={24} color="#dc2626" />,
      path: '/tasks',
      color: 'border-l-4 border-red-600'
    }
  ];

  return (
    <div className="w-full mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-700">Overview</h3>
        <button 
          onClick={onRefresh} 
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div 
            key={card.id}
            onClick={() => navigate(card.path)}
            className={`bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer ${card.color}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 font-medium">{card.title}</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{card.value}</h3>
              </div>
              <div className="p-3 bg-gray-50 rounded-full">
                {card.icon}
              </div>
            </div>
            
            <div className="mt-4 flex items-center text-sm">
              {card.trendUp ? (
                <ArrowUp size={14} className="text-green-500 mr-1" />
              ) : (
                <ArrowDown size={14} className="text-red-500 mr-1" />
              )}
              <span className={card.trendUp ? 'text-green-600' : 'text-red-600'}>
                {card.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryCards;