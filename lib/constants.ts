export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Very High';

export interface AssetClassConfig {
  id: string;
  name: string;
  description: string;
  riskLevel: RiskLevel;
  volatilityLabel: string;
  baseAPY: number; // 0.05 for 5%
  minTimeHorizon: number; // years
  maxTimeHorizon: number; // years
  color: string;
}

export const ASSET_CLASSES: Record<string, AssetClassConfig> = {
  savings: {
    id: 'savings',
    name: 'High Yield Savings',
    description: 'Secure, FDIC-insured savings account with guaranteed returns.',
    riskLevel: 'Low',
    volatilityLabel: 'Stable',
    baseAPY: 0.045, // 4.5%
    minTimeHorizon: 1,
    maxTimeHorizon: 30,
    color: 'bg-emerald-500',
  },
  bonds: {
    id: 'bonds',
    name: 'Government Bonds',
    description: 'Fixed-income securities backed by government stability.',
    riskLevel: 'Medium',
    volatilityLabel: 'Low',
    baseAPY: 0.055, // 5.5%
    minTimeHorizon: 1,
    maxTimeHorizon: 30,
    color: 'bg-blue-500',
  },
  indexFunds: {
    id: 'index-funds',
    name: 'Index Funds (S&P 500)',
    description: 'Diversified portfolio tracking major market indices.',
    riskLevel: 'High',
    volatilityLabel: 'Moderate',
    baseAPY: 0.10, // 10% average
    minTimeHorizon: 5,
    maxTimeHorizon: 50,
    color: 'bg-indigo-500',
  },
  crypto: {
    id: 'crypto',
    name: 'Cryptocurrency',
    description: 'High-risk, high-reward digital assets with extreme volatility.',
    riskLevel: 'Very High',
    volatilityLabel: 'Extreme',
    baseAPY: 0.25, // Speculative 25%
    minTimeHorizon: 1,
    maxTimeHorizon: 10,
    color: 'bg-purple-500',
  },
};
