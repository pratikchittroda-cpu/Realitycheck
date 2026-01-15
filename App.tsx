import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import InputForm from './components/InputForm';
import ResultCard from './components/ResultCard';
import { analyzeFinances } from './services/geminiService';
import { FinancialProfile, CalculatedMetrics, FullAnalysis } from './types';
import { Activity } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<FullAnalysis | null>(null);

  const calculateMetrics = (profile: FinancialProfile): CalculatedMetrics => {
    const fixedExpenses = 
      profile.rentOrMaintenance + 
      profile.groceriesAndUtilities + 
      profile.schoolFees + 
      profile.medicalExpenses;
    
    const totalExpenses = fixedExpenses + profile.emis;
    const disposableIncome = profile.monthlyIncome - totalExpenses;
    
    // Ratios
    const debtToIncomeRatio = profile.emis / profile.monthlyIncome;
    const emergencyFundMonths = totalExpenses > 0 ? profile.currentSavings / totalExpenses : 0;
    const savingsRate = disposableIncome > 0 ? disposableIncome / profile.monthlyIncome : 0;

    return {
      totalExpenses,
      disposableIncome,
      debtToIncomeRatio,
      emergencyFundMonths,
      savingsRate
    };
  };

  const handleProfileSubmit = async (profile: FinancialProfile) => {
    setLoading(true);
    setAnalysis(null);
    
    try {
      // 1. Calculate Math locally
      const metrics = calculateMetrics(profile);

      // 2. Get AI Insights
      const aiResult = await analyzeFinances(profile, metrics);

      // 3. Set State
      setAnalysis({
        ...metrics,
        aiAnalysis: aiResult
      });

    } catch (error) {
      alert("Failed to analyze. Please check your API key or try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-red-400" />
            <div>
              <h1 className="text-xl font-bold tracking-tight">RealityCheck<span className="text-red-400">.India</span></h1>
              <p className="text-xs text-slate-400 hidden sm:block">Practical Financial Reality Engine</p>
            </div>
          </div>
          <button 
             onClick={() => setAnalysis(null)}
             className="text-sm text-slate-300 hover:text-white underline"
          >
            Reset
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 mt-6">
        {!analysis ? (
          <div className="max-w-2xl mx-auto">
             <div className="mb-8 text-center">
               <h2 className="text-2xl font-bold text-slate-800 mb-2">How stable is your life, really?</h2>
               <p className="text-slate-600">
                 No fluff. No selling investments. Just a brutal mathematical and logical assessment of your middle-class reality in India.
               </p>
             </div>
             <InputForm onSubmit={handleProfileSubmit} isLoading={loading} />
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <ResultCard 
              metrics={analysis} 
              aiData={analysis.aiAnalysis!} 
              income={analysis.disposableIncome + analysis.totalExpenses} // reverse calc for display
            />
            <div className="mt-8 text-center">
              <button 
                onClick={() => setAnalysis(null)}
                className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-6 rounded-lg hover:bg-slate-50"
              >
                Run Another Simulation
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;