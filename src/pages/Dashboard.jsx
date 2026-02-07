import React from 'react';
// FIX: Ensure path is '../contexts/DataContext' (plural)
import { useData } from '../contexts/DataContext'; 
import SummaryCards from '../components/dashboard/SummaryCards'; 
import PayrollCharts from '../components/dashboard/PayrollCharts';
import PendingTasks from '../components/dashboard/PendingTasks';

const Dashboard = () => {
  // 1. Get settings from the Brain
  const { employees, tasks, settings } = useData();

  // 2. Calculations
  const activeEmployees = employees ? employees.filter(e => e.status === 'Active').length : 0;
  const pendingCount = tasks ? tasks.filter(t => t.status === 'Pending').length : 0;
  
  const liveMetrics = {
    totalEmployees: employees ? employees.length : 0,
    activePayrollCount: activeEmployees,
    pendingTasks: pendingCount
  };

  // 3. Use the Company Name from settings (or default if missing)
  const companyName = settings?.companyName || 'Executive';

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        {/* DYNAMIC TITLE HERE */}
        <h1 className="text-2xl font-bold text-gray-800">{companyName} Dashboard</h1>
        <p className="text-gray-500">Overview of {companyName}'s performance</p>
      </div>

      <SummaryCards 
        metrics={liveMetrics} 
        onRefresh={() => window.location.reload()} 
        loading={false} 
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
        <div className="xl:col-span-2">
          <PayrollCharts />
        </div>
        <div className="xl:col-span-1">
          <PendingTasks />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;