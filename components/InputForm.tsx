import React, { useState } from 'react';
import { FinancialProfile } from '../types';
import { IndianRupee, Users, Building2, Wallet, AlertCircle } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: FinancialProfile) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<FinancialProfile>({
    monthlyIncome: 80000,
    currentSavings: 200000,
    rentOrMaintenance: 15000,
    emis: 0,
    groceriesAndUtilities: 15000,
    schoolFees: 5000,
    medicalExpenses: 3000,
    dependents: 2,
    age: 30,
    cityTier: 'Tier 1'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'cityTier' ? value : Number(value)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="border-b border-slate-100 pb-4 mb-4">
        <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-indigo-600" />
          Income & Assets
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Monthly In-hand Income (₹)</label>
            <input
              type="number"
              name="monthlyIncome"
              value={formData.monthlyIncome}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Total Liquid Savings (₹)</label>
            <input
              type="number"
              name="currentSavings"
              value={formData.currentSavings}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
              required
            />
          </div>
        </div>
      </div>

      <div className="border-b border-slate-100 pb-4 mb-4">
        <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-600" />
          Fixed Outflows (Monthly)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Rent / Maintenance (₹)</label>
            <input
              type="number"
              name="rentOrMaintenance"
              value={formData.rentOrMaintenance}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Total EMIs (Home/Car/Personal) (₹)</label>
            <input
              type="number"
              name="emis"
              value={formData.emis}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Groceries & Utilities (₹)</label>
            <input
              type="number"
              name="groceriesAndUtilities"
              value={formData.groceriesAndUtilities}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">School Fees & Classes (₹)</label>
            <input
              type="number"
              name="schoolFees"
              value={formData.schoolFees}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
            />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-600" />
          Family Context
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
           <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Dependents</label>
            <input
              type="number"
              name="dependents"
              value={formData.dependents}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Parents' Medical (Monthly Avg) (₹)</label>
            <input
              type="number"
              name="medicalExpenses"
              value={formData.medicalExpenses}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">City Tier</label>
            <select
              name="cityTier"
              value={formData.cityTier}
              onChange={handleChange}
              className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white"
            >
              <option value="Tier 1">Tier 1 (Metro)</option>
              <option value="Tier 2">Tier 2</option>
              <option value="Tier 3">Tier 3</option>
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>Computing Reality...</>
        ) : (
          <>
            <IndianRupee className="w-5 h-5" />
            Generate Reality Check
          </>
        )}
      </button>
      <p className="text-xs text-center text-slate-500 mt-2">
        Data is processed locally and via secure AI. No data is stored on servers.
      </p>
    </form>
  );
};

export default InputForm;