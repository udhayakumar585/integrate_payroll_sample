import React, { useState, useEffect } from 'react';
import './style/PayrollModule.css';
import SalarySlipModal from './Payroll/SalarySlipModal.jsx';

const PayrollModule = () => {
  const [employees, setEmployees] = useState([
    { 
      id: 1, 
      name: 'Rajesh Kumar', 
      department: 'IT', 
      position: 'Senior Developer',
      basicSalary: 75000,
      allowances: 15000,
      deductions: 8000,
      netSalary: 82000,
      status: 'paid',
      paymentDate: '2024-01-25'
    },
    { 
      id: 2, 
      name: 'Priya Sharma', 
      department: 'HR', 
      position: 'HR Manager',
      basicSalary: 65000,
      allowances: 12000,
      deductions: 6000,
      netSalary: 71000,
      status: 'pending',
      paymentDate: '2024-01-30'
    },
    { 
      id: 3, 
      name: 'Amit Patel', 
      department: 'Finance', 
      position: 'Accountant',
      basicSalary: 55000,
      allowances: 10000,
      deductions: 5000,
      netSalary: 60000,
      status: 'processing',
      paymentDate: '2024-01-28'
    },
    { 
      id: 4, 
      name: 'Sneha Reddy', 
      department: 'Marketing', 
      position: 'Marketing Head',
      basicSalary: 80000,
      allowances: 20000,
      deductions: 10000,
      netSalary: 90000,
      status: 'paid',
      paymentDate: '2024-01-25'
    },
  ]);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showCalculator, setShowCalculator] = useState(false);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [isSlipModalOpen, setIsSlipModalOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [formData, setFormData] = useState({
    basicSalary: '',
    allowances: '',
    deductions: '',
  });

  // Check for mobile view on mount and resize
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 992);
    };

    // Initial check
    checkMobileView();

    // Add event listener
    window.addEventListener('resize', checkMobileView);

    // Cleanup
    return () => window.removeEventListener('resize', checkMobileView);
  }, []);

  // Calculate total salary
  const totalSalary = employees.reduce((sum, emp) => sum + emp.netSalary, 0);

  // Process payroll
  const processPayroll = () => {
    setEmployees(employees.map(emp => 
      emp.status === 'pending' || emp.status === 'processing'
        ? { 
            ...emp, 
            status: 'paid', 
            paymentDate: new Date().toLocaleDateString('en-IN') 
          }
        : emp
    ));
    alert('Payroll processing completed for all pending employees!');
  };

  // Calculate salary
  const calculateSalary = () => {
    const basic = parseFloat(formData.basicSalary) || 0;
    const allowances = parseFloat(formData.allowances) || 0;
    const deductions = parseFloat(formData.deductions) || 0;
    return basic + allowances - deductions;
  };

  // Handle viewing salary slip
  const handleViewSlip = (employee, e) => {
    e?.stopPropagation();
    setViewingEmployee(employee);
    setIsSlipModalOpen(true);
  };

  // Handle paying individual employee
  const handlePayNow = (employeeId, e) => {
    e?.stopPropagation();
    setEmployees(employees.map(emp => 
      emp.id === employeeId 
        ? { 
            ...emp, 
            status: 'paid', 
            paymentDate: new Date().toLocaleDateString('en-IN') 
          }
        : emp
    ));
    alert('Payment processed successfully!');
  };

  // Download payslips
  const handleDownloadPayslips = () => {
    const paidEmployees = employees.filter(emp => emp.status === 'paid');
    if (paidEmployees.length === 0) {
      alert('No paid employees found to download payslips.');
      return;
    }
    alert(`Downloading payslips for ${paidEmployees.length} employee(s)...`);
  };

  // Email payslips
  const handleEmailPayslips = () => {
    alert('Sending email notifications to all employees...');
  };

  // Mobile View Employee Details
  const MobileEmployeeCard = ({ employee }) => (
    <div className="mobile-employee-card" onClick={() => setSelectedEmployee(employee.id)}>
      <div className="mobile-card-header">
        <div className="mobile-avatar">👤</div>
        <div>
          <h4>{employee.name}</h4>
          <p className="mobile-position">{employee.position}</p>
        </div>
        <span className={`mobile-status status-${employee.status}`}>
          {employee.status.toUpperCase()}
        </span>
      </div>
      
      <div className="mobile-card-body">
        <div className="mobile-detail-row">
          <span>Department:</span>
          <span className={`dept-badge dept-${employee.department.toLowerCase()}`}>
            {employee.department}
          </span>
        </div>
        
        <div className="mobile-detail-row">
          <span>Basic:</span>
          <span>₹{employee.basicSalary.toLocaleString()}</span>
        </div>
        
        <div className="mobile-detail-row">
          <span>Allowances:</span>
          <span className="text-success">+₹{employee.allowances.toLocaleString()}</span>
        </div>
        
        <div className="mobile-detail-row">
          <span>Deductions:</span>
          <span className="text-danger">-₹{employee.deductions.toLocaleString()}</span>
        </div>
        
        <div className="mobile-detail-row">
          <span>Net Salary:</span>
          <span className="net-salary">₹{employee.netSalary.toLocaleString()}</span>
        </div>
        
        <div className="mobile-detail-row">
          <span>Payment Date:</span>
          <span>{employee.paymentDate}</span>
        </div>
      </div>
      
      <div className="mobile-card-footer">
        {employee.status !== 'paid' ? (
          <button 
            className="btn-pay mobile-btn"
            onClick={(e) => handlePayNow(employee.id, e)}
          >
            💳 Pay Now
          </button>
        ) : (
          <button 
            className="btn-view mobile-btn"
            onClick={(e) => handleViewSlip(employee, e)}
          >
            📄 View Slip
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="payroll-module">
      {/* Header with Actions */}
      <div className="payroll-header">
        <div>
          <h1>Payroll Processing</h1>
          <p>Manage salary payments and deductions</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={processPayroll}>
            🚀 Process Payroll
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={() => setShowCalculator(!showCalculator)}
          >
            {showCalculator ? '❌ Close' : '🧮 Calculator'}
          </button>
        </div>
      </div>

      {/* Summary Cards - Responsive Grid */}
      <div className="summary-grid">
        <div className="summary-card">
          <div className="card-icon">👥</div>
          <div>
            <h3>Total Employees</h3>
            <p className="card-value">{employees.length}</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="card-icon">💰</div>
          <div>
            <h3>Total Salary</h3>
            <p className="card-value">₹{totalSalary.toLocaleString()}</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="card-icon">✅</div>
          <div>
            <h3>Paid This Month</h3>
            <p className="card-value">{employees.filter(e => e.status === 'paid').length}</p>
          </div>
        </div>
        
        <div className="summary-card">
          <div className="card-icon">⏳</div>
          <div>
            <h3>Pending</h3>
            <p className="card-value">{employees.filter(e => e.status !== 'paid').length}</p>
          </div>
        </div>
      </div>

      {/* Salary Calculator */}
      {showCalculator && (
        <div className="calculator-card">
          <div className="calculator-header">
            <h3>Salary Calculator</h3>
            <button 
              className="btn-close-calc"
              onClick={() => setShowCalculator(false)}
            >
              ✕
            </button>
          </div>
          <div className="calculator-form">
            <div className="input-group">
              <label>Basic Salary (₹)</label>
              <input 
                type="number"
                value={formData.basicSalary}
                onChange={(e) => setFormData({...formData, basicSalary: e.target.value})}
                placeholder="Enter basic salary"
              />
            </div>
            
            <div className="input-group">
              <label>Allowances (₹)</label>
              <input 
                type="number"
                value={formData.allowances}
                onChange={(e) => setFormData({...formData, allowances: e.target.value})}
                placeholder="Bonuses, incentives"
              />
            </div>
            
            <div className="input-group">
              <label>Deductions (₹)</label>
              <input 
                type="number"
                value={formData.deductions}
                onChange={(e) => setFormData({...formData, deductions: e.target.value})}
                placeholder="Tax, PF, insurance"
              />
            </div>
            
            <div className="calculator-result">
              <h4>Net Salary: ₹{calculateSalary().toLocaleString()}</h4>
            </div>
          </div>
        </div>
      )}

      {/* Employee Payroll Table */}
      <div className="payroll-table-container">
        <div className="table-header">
          <h2>Employee Payroll Details</h2>
          <div className="table-info">
            <span className="employee-count">{employees.length} employees</span>
            {isMobileView && (
              <button className="btn-sm btn-outline-primary" onClick={() => setShowCalculator(!showCalculator)}>
                {showCalculator ? 'Hide' : 'Show'} Calculator
              </button>
            )}
          </div>
        </div>
        
        {/* Desktop Table View */}
        {!isMobileView ? (
          <div className="table-responsive-wrapper">
            <table className="payroll-table">
              <thead>
                <tr>
                  <th className="col-employee">Employee</th>
                  <th className="col-dept">Department</th>
                  <th className="col-position">Position</th>
                  <th className="col-basic">Basic Salary</th>
                  <th className="col-allowances">Allowances</th>
                  <th className="col-deductions">Deductions</th>
                  <th className="col-net">Net Salary</th>
                  <th className="col-status">Status</th>
                  <th className="col-date">Payment Date</th>
                  <th className="col-action">Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr 
                    key={employee.id}
                    className={selectedEmployee === employee.id ? 'selected' : ''}
                    onClick={() => setSelectedEmployee(employee.id)}
                  >
                    <td className="col-employee">
                      <div className="employee-cell">
                        <div className="avatar">👤</div>
                        <div>
                          <strong>{employee.name}</strong>
                          <small>ID: EMP{employee.id.toString().padStart(3, '0')}</small>
                        </div>
                      </div>
                    </td>
                    <td className="col-dept">
                      <span className={`dept-badge dept-${employee.department.toLowerCase()}`}>
                        {employee.department}
                      </span>
                    </td>
                    <td className="col-position">{employee.position}</td>
                    <td className="col-basic">₹{employee.basicSalary.toLocaleString()}</td>
                    <td className="col-allowances text-success">+₹{employee.allowances.toLocaleString()}</td>
                    <td className="col-deductions text-danger">-₹{employee.deductions.toLocaleString()}</td>
                    <td className="col-net net-salary">₹{employee.netSalary.toLocaleString()}</td>
                    <td className="col-status">
                      <span className={`status-badge status-${employee.status}`}>
                        {employee.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="col-date">{employee.paymentDate}</td>
                    <td className="col-action">
                      {employee.status !== 'paid' ? (
                        <button 
                          className="btn-pay"
                          onClick={(e) => handlePayNow(employee.id, e)}
                        >
                          💳 Pay Now
                        </button>
                      ) : (
                        <button 
                          className="btn-view"
                          onClick={(e) => handleViewSlip(employee, e)}
                        >
                          📄 View Slip
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Mobile Card View */
          <div className="mobile-employees-list">
            {employees.map((employee) => (
              <MobileEmployeeCard key={employee.id} employee={employee} />
            ))}
          </div>
        )}
      </div>

      {/* Payroll Summary */}
      <div className="payroll-summary">
        <div className="summary-header">
          <h3>Payroll Summary - January 2026</h3>
          <div className="summary-stats">
            <span className="stat-item">Total: ₹{totalSalary.toLocaleString()}</span>
            <span className="stat-item">Paid: {employees.filter(e => e.status === 'paid').length}</span>
            <span className="stat-item">Pending: {employees.filter(e => e.status !== 'paid').length}</span>
          </div>
        </div>
        <div className="summary-details">
          <div className="summary-item">
            <span>Total Gross Salary:</span>
            <span>₹{(totalSalary * 1.15).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <span>Total Deductions:</span>
            <span>₹{(totalSalary * 0.15).toLocaleString()}</span>
          </div>
          <div className="summary-item total">
            <span>Net Payable Amount:</span>
            <span className="net-total">₹{totalSalary.toLocaleString()}</span>
          </div>
        </div>
        <div className="summary-actions">
          <button className="btn btn-primary btn-icon-left" onClick={handleDownloadPayslips}>
            <span>📥</span> Download Payslips
          </button>
          <button className="btn btn-secondary btn-icon-left" onClick={handleEmailPayslips}>
            <span>📧</span> Email to All
          </button>
          <button className="btn btn-outline-primary btn-sm" onClick={processPayroll}>
            🚀 Process All
          </button>
        </div>
      </div>

      {/* Salary Slip Modal */}
      <SalarySlipModal
        employee={viewingEmployee}
        isOpen={isSlipModalOpen}
        onClose={() => setIsSlipModalOpen(false)}
      />
    </div>
  );
};

export default PayrollModule;