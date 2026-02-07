import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { FaArrowLeft, FaSearch, FaUserPlus, FaEdit, FaTrash } from 'react-icons/fa';

const EmployeeManagement = () => {
  const navigate = useNavigate();
  const { employees, addEmployee, updateEmployee, deleteEmployee, settings } = useData();
  
  const [term, setTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', role: '', dept: '', salary: '', status: 'Active' });
  const [editingId, setEditingId] = useState(null);

  // Helper for Currency Symbol
  const getCurrencySymbol = (code) => {
    if (code === 'EUR') return '€';
    if (code === 'GBP') return '£';
    if (code === 'INR') return '₹';
    return '$';
  };
  const symbol = getCurrencySymbol(settings?.currency || 'USD');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateEmployee(editingId, formData);
    else addEmployee(formData);
    setIsModalOpen(false);
  };

  const openEdit = (emp) => {
    setEditingId(emp.id);
    setFormData(emp);
    setIsModalOpen(true);
  };

  const filtered = employees ? employees.filter(e => e.name.toLowerCase().includes(term.toLowerCase())) : [];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employee Management</h1>
          <p className="text-gray-500">Manage your team members and roles.</p>
        </div>
        <button 
          onClick={() => { setEditingId(null); setFormData({name:'', role:'', dept:'', salary:'', status:'Active'}); setIsModalOpen(true); }} 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-sm"
        >
          <FaUserPlus /> Add Employee
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-0 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative max-w-md">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input 
              className="pl-10 w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" 
              placeholder="Search employees..." 
              value={term} 
              onChange={e => setTerm(e.target.value)} 
            />
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm font-semibold">
            <tr><th className="p-4">Name</th><th className="p-4">Role</th><th className="p-4">Dept</th><th className="p-4">Salary</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(emp => (
              <tr key={emp.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{emp.name}</td>
                <td className="p-4 text-gray-500">{emp.role}</td>
                <td className="p-4"><span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-medium">{emp.dept}</span></td>
                {/* DYNAMIC SYMBOL */}
                <td className="p-4 text-gray-900 font-medium">{symbol}{Number(emp.salary).toLocaleString()}</td>
                <td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${emp.status==='Active'?'bg-green-100 text-green-700':'bg-yellow-100 text-yellow-700'}`}>{emp.status}</span></td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <button onClick={() => openEdit(emp)} className="text-blue-600 hover:bg-blue-50 p-2 rounded transition-colors"><FaEdit /></button>
                  <button onClick={() => deleteEmployee(emp.id)} className="text-red-600 hover:bg-red-50 p-2 rounded transition-colors"><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-xl w-96 shadow-2xl">
            <h2 className="text-lg font-bold mb-4">{editingId ? 'Edit' : 'Add'} Employee</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input placeholder="Name" className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500" value={formData.name} onChange={e=>setFormData({...formData, name:e.target.value})} required />
              <input placeholder="Role" className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500" value={formData.role} onChange={e=>setFormData({...formData, role:e.target.value})} required />
              <select className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500" value={formData.dept} onChange={e=>setFormData({...formData, dept:e.target.value})}>
                <option value="">Select Dept</option><option value="Engineering">Engineering</option><option value="Sales">Sales</option><option value="HR">HR</option><option value="Marketing">Marketing</option>
              </select>
              <input type="number" placeholder="Salary" className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500" value={formData.salary} onChange={e=>setFormData({...formData, salary:e.target.value})} required />
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium">Save Employee</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;