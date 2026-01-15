import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';

interface ChartProps {
  income: number;
  fixedExpenses: number;
  emis: number;
  savings: number;
}

const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#64748b'];

export const ExpenseBreakdownChart: React.FC<ChartProps> = ({ income, fixedExpenses, emis, savings }) => {
  // If expenses > income, savings is effectively 0 or negative for visual purposes
  const disposable = Math.max(0, income - fixedExpenses - emis);
  
  const data = [
    { name: 'Fixed Needs', value: fixedExpenses },
    { name: 'EMIs (Debt)', value: emis },
    { name: 'Disposable/Savings', value: disposable },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const InflationChart: React.FC<{ currentExpenses: number }> = ({ currentExpenses }) => {
  // Projection over 10 years with 7% inflation
  const data = Array.from({ length: 11 }, (_, i) => {
    const year = new Date().getFullYear() + i;
    const inflatedAmount = Math.round(currentExpenses * Math.pow(1.07, i));
    return {
      year,
      amount: inflatedAmount,
    };
  });

  return (
    <div className="h-64 w-full mt-4">
      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 text-center">
        Cost of Living Projection (7% Inflation)
      </h4>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="year" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Monthly Cost']} />
          <Area type="monotone" dataKey="amount" stroke="#ef4444" fillOpacity={1} fill="url(#colorAmount)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
