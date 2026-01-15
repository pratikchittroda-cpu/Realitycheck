import { GoogleGenAI, Type } from "@google/genai";
import { FinancialProfile, CalculatedMetrics, AiAnalysis } from "../types";

const apiKey = process.env.API_KEY || ''; 
// In a real deployed environment, this is injected. 
// For this demo, we assume the environment handles it.

const ai = new GoogleGenAI({ apiKey });

export const analyzeFinances = async (
  profile: FinancialProfile, 
  metrics: CalculatedMetrics
): Promise<AiAnalysis> => {
  
  const prompt = `
    Act as a "Practical Financial Reality Engine" for a middle-class Indian individual.
    
    User Profile:
    - Age: ${profile.age}
    - City: ${profile.cityTier}
    - Monthly In-hand Income: ₹${profile.monthlyIncome}
    - Total Monthly Fixed Expenses (Needs): ₹${metrics.totalExpenses}
    - EMIs: ₹${profile.emis} (Debt-to-Income: ${(metrics.debtToIncomeRatio * 100).toFixed(1)}%)
    - Dependents: ${profile.dependents}
    - Current Savings: ₹${profile.currentSavings} (Runway: ${metrics.emergencyFundMonths.toFixed(1)} months)

    Rules:
    1. No luxury assumptions. Be conservative.
    2. Consider Indian specific context: Education inflation (10%), Medical inflation (14%), Job market volatility.
    3. Be direct and slightly ruthless. Do not sugarcoat bad debt ratios.

    Output strictly JSON matching this schema:
    {
      "financialSnapshot": "A 2-sentence summary of their current standing.",
      "monthlyRealityBreakdown": "Explain where their money is actually going vs where they think it is.",
      "hiddenRisks": ["Risk 1", "Risk 2", "Risk 3"],
      "sustainableStrategy": "A concrete, boring, step-by-step plan to survive and slowly build.",
      "warning": "One critical warning about a future event they are likely ignoring (e.g., parents' health, layoff, education cost spike)."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            financialSnapshot: { type: Type.STRING },
            monthlyRealityBreakdown: { type: Type.STRING },
            hiddenRisks: { type: Type.ARRAY, items: { type: Type.STRING } },
            sustainableStrategy: { type: Type.STRING },
            warning: { type: Type.STRING },
          },
          required: ["financialSnapshot", "monthlyRealityBreakdown", "hiddenRisks", "sustainableStrategy", "warning"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AiAnalysis;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to generate financial reality check.");
  }
};
