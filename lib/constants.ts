// Economic constants
export const INFLATION_RATE = 0.025; // 2.5% average (last 10 years)
export const MIN_WAGE_GROWTH = 0.045; // 4.5% average (last 10 years)
export const SAVINGS_RATE = 0.0325; // 3.25% average bank deposit rate
export const BOND_BASE_RATE = 0.0300; // 3.00% base rate
export const BOND_PREMIUM_RATE = 0.0069; // 0.69% premium rate
export const BOND_TOTAL_RATE = BOND_BASE_RATE + BOND_PREMIUM_RATE; // 3.69% total

// Initial investment amount (normalized)
export const INITIAL_INVESTMENT = 100;

// Simulation period
export const SIMULATION_YEARS = 10;

// Chart colors
export const CHART_COLORS = {
  cash: '#9CA3AF', // Gray
  inflation: '#EF4444', // Red
  minWage: '#F59E0B', // Orange
  savings: '#60A5FA', // Light blue
  bond: '#10B981', // Green
  kospi: '#3B82F6', // Blue
  kosdaq: '#8B5CF6', // Purple
  sp500: '#1E40AF', // Dark blue
  nasdaq: '#14B8A6', // Teal
  qld: '#EC4899', // Pink
};

// Scenario definitions
export const SCENARIOS = {
  CASH: 'cash',
  INFLATION: 'inflation',
  MIN_WAGE: 'minWage',
  SAVINGS: 'savings',
  BOND: 'bond',
  KOSPI: 'kospi',
  KOSDAQ: 'kosdaq',
  SP500: 'sp500',
  NASDAQ: 'nasdaq',
  QLD: 'qld',
} as const;
