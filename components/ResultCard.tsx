import React from 'react';
import { CalculatedMetrics, AiAnalysis } from '../types';
import { ExpenseBreakdownChart, InflationChart } from './Charts';
import { AlertTriangle, ShieldAlert, CheckCircle, TrendingUp, Skull } from 'lucide-react';

interface ResultCardProps {
  metrics: CalculatedMetrics;
  aiData: AiAnalysis;
  income: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ metrics, aiData, income }) => {
  const isDanger = metrics.debtToIncomeRatio > 0.4 || metrics.emergencyFundMonths < 3;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. Financial Snapshot */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-lg text-slate-800">1. Financial Snapshot</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${isDanger ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {isDanger ? 'HIGH RISK' : 'STABLE'}
          </span>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
           <div>
              <p className="text-slate-600 mb-4 italic leading-relaxed">
                "{aiData.financialSnapshot}"
              </p>
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 uppercase">Emergency Fund</p>
                    <p className={`text-xl font-bold ${metrics.emergencyFundMonths < 3 ? 'text-red-600' : 'text-slate-800'}`}>
                      {metrics.emergencyFundMonths.toFixed(1)} Months
                    </p>
                 </div>
                 <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 uppercase">Debt-to-Income</p>
                    <p className={`text-xl font-bold ${metrics.debtToIncomeRatio > 0.4 ? 'text-red-600' : 'text-slate-800'}`}>
                      {(metrics.debtToIncomeRatio * 100).toFixed(0)}%
                    </p>
                 </div>
              </div>
           </div>
           <div>
             <ExpenseBreakdownChart 
                income={income} 
                fixedExpenses={metrics.totalExpenses - (income * metrics.debtToIncomeRatio)} // approx logic for chart
                emis={income * metrics.debtToIncomeRatio} 
                savings={metrics.disposableIncome}
             />
           </div>
        </div>
      </div>

      {/* 2. Monthly Reality Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          2. Monthly Reality Breakdown
        </h3>
        <p className="text-slate-700 mb-6 leading-relaxed border-l-4 border-indigo-200 pl-4">
          {aiData.monthlyRealityBreakdown}
        </p>
        <InflationChart currentExpenses={metrics.totalExpenses} />
        <p className="text-xs text-slate-500 mt-2 text-center">
          *Visualization of how 7% inflation doubles your expenses every ~10 years.
        </p>
      </div>

      {/* 3. Hidden Risks */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-orange-600" />
          3. Hidden Risks
        </h3>
        <ul className="space-y-3">
          {aiData.hiddenRisks.map((risk, idx) => (
            <li key={idx} className="flex items-start gap-3 bg-orange-50 p-3 rounded-md">
              <span className="text-orange-600 font-bold mt-1">•</span>
              <span className="text-slate-700">{risk}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Sustainable Strategy */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          4. Sustainable Strategy
        </h3>
        <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-wrap">
          {aiData.sustainableStrategy}
        </div>
      </div>

      {/* 5. The WARNING */}
      <div className="bg-red-50 rounded-xl border-l-8 border-red-600 p-6 relative overflow-hidden">
        <Skull className="absolute -right-4 -bottom-4 w-32 h-32 text-red-100 pointer-events-none" />
        <h3 className="font-bold text-xl text-red-800 mb-2 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          5. The WARNING Most Ignore
        </h3>
        <p className="text-red-900 font-medium text-lg relative z-10 leading-relaxed">
          {aiData.warning}
        </p>
      </div>

    </div>
  );
};

export default ResultCard;
