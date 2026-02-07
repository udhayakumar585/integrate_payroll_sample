import React, { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { Save, Building, CreditCard, Mail, Calendar, DollarSign } from 'lucide-react';

const Settings = () => {
  const { settings, updateSettings } = useData();
  
  const [formData, setFormData] = useState(settings || {});
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (updateSettings) {
        updateSettings(formData);
        setMessage('Settings saved successfully!');
        setTimeout(() => setMessage(''), 3000);
    } else {
        console.error("updateSettings function is missing from Context!");
    }
  };

  return (
    // Added pb-20 to ensure button has space at the bottom
    <div className="p-8 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500">Manage your organization profile and payroll preferences.</p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg flex items-center border border-green-200">
            <span className="mr-2">✓</span> {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Organization Profile */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
              <Building size={20} className="text-blue-600" />
              <h2 className="font-semibold text-gray-800">Organization Profile</h2>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input 
                  type="text" name="companyName" value={formData.companyName || ''} onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tax ID / EIN</label>
                <input 
                  type="text" name="taxId" value={formData.taxId || ''} onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Office Address</label>
                <textarea 
                  name="address" value={formData.address || ''} onChange={handleChange} rows="3"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="email" name="contactEmail" value={formData.contactEmail || ''} onChange={handleChange}
                    className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payroll Preferences */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
              <CreditCard size={20} className="text-green-600" />
              <h2 className="font-semibold text-gray-800">Payroll Preferences</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                <div className="relative">
                  <DollarSign size={18} className="absolute left-3 top-3 text-gray-400" />
                  <select 
                    name="currency" value={formData.currency || 'USD'} onChange={handleChange}
                    className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="INR">INR (₹)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Default Pay Day</label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-3 text-gray-400" />
                  <select 
                    name="payDay" value={formData.payDay || '30'} onChange={handleChange}
                    className="w-full pl-10 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="15">15th of the Month</option>
                    <option value="25">25th of the Month</option>
                    <option value="30">End of Month (30th)</option>
                    <option value="1">1st of Next Month</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button 
              type="submit" 
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold shadow-md hover:bg-blue-700 transition flex items-center gap-2"
            >
              <Save size={20} /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;