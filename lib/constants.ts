// Economic constants
export const INFLATION_RATE = 0.021; // 2.1% (2025 latest)
export const MIN_WAGE_GROWTH = 0.045; // 4.5% average (last 10 years)
export const SAVINGS_RATE = 0.0300; // 3.00% (Base rate 2.50% + spread)
export const BOND_BASE_RATE = 0.0352; // 3.52% (Personal Investment Bond 10-year Coupon)
export const BOND_PREMIUM_RATE = 0.0100; // 1.00% Additional Rate (Held to maturity)
export const BOND_TOTAL_RATE = BOND_BASE_RATE + BOND_PREMIUM_RATE; // 4.52% Total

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
