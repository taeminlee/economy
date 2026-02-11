import { INITIAL_INVESTMENT } from './constants';
import type { SlidingWindowResult, HistoricalDataPoint } from '@/types';

/**
 * Calculate compound growth over a period
 * @param principal - Initial investment amount
 * @param annualRate - Annual growth rate (e.g., 0.05 for 5%)
 * @param years - Number of years
 * @returns Array of values for each year
 */
export function calculateCompoundGrowth(
  principal: number,
  annualRate: number,
  years: number
): number[] {
  const values: number[] = [principal];

  for (let year = 1; year <= years; year++) {
    values.push(principal * Math.pow(1 + annualRate, year));
  }

  return values;
}

/**
 * Calculate sliding window min/median/max for historical data
 * @param historicalData - Array of historical data points with date and value
 * @param windowSize - Size of the sliding window (default: 10 years)
 * @returns Array of sliding window results for each year
 */
export function calculateSlidingWindow(
  historicalData: HistoricalDataPoint[],
  windowSize: number = 10
): SlidingWindowResult[] {
  // Sort data by date
  const sortedData = [...historicalData].sort((a, b) =>
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Calculate annual returns for each possible window
  const windows: number[][] = [];

  // Need at least windowSize years of data
  const requiredMonths = windowSize * 12;

  for (let i = 0; i <= sortedData.length - requiredMonths; i += 12) {
    const windowData = sortedData.slice(i, i + requiredMonths);
    if (windowData.length < requiredMonths) continue;

    const yearlyReturns: number[] = [INITIAL_INVESTMENT]; // Year 0 starts at 100

    // Calculate cumulative returns for each year
    const initialValue = windowData[0].value;

    for (let year = 1; year <= windowSize; year++) {
      const monthIndex = year * 12 - 1; // End of year (0-indexed)
      if (monthIndex < windowData.length) {
        const currentValue = windowData[monthIndex].value;
        const totalGrowthFactor = currentValue / initialValue;
        yearlyReturns.push(INITIAL_INVESTMENT * totalGrowthFactor);
      }
    }

    if (yearlyReturns.length === windowSize + 1) {
      windows.push(yearlyReturns);
    }
  }

  // Calculate min/median/max for each year
  const results: SlidingWindowResult[] = [];

  for (let year = 0; year <= windowSize; year++) {
    const yearValues = windows.map(w => w[year]).filter(v => v !== undefined).sort((a, b) => a - b);

    if (yearValues.length > 0) {
      const min = yearValues[0];
      const max = yearValues[yearValues.length - 1];
      const median = yearValues[Math.floor(yearValues.length / 2)];

      results.push({ year, min, median, max });
    } else {
      // Fallback if no data
      results.push({ year, min: INITIAL_INVESTMENT, median: INITIAL_INVESTMENT, max: INITIAL_INVESTMENT });
    }
  }

  return results;
}

/**
 * Generate mock historical data for demonstration with seeded randomness
 * This should be replaced with real API data
 */
export function generateMockHistoricalData(
  startYear: number,
  endYear: number,
  baseValue: number = 1000,
  volatility: number = 0.15,
  trend: number = 0.08,
  seedValue: number = 12345
): HistoricalDataPoint[] {
  const data: HistoricalDataPoint[] = [];
  let currentValue = baseValue;

  // Simple seeded random number generator for consistency
  let seed = seedValue;
  const seededRandom = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  for (let year = startYear; year <= endYear; year++) {
    for (let month = 1; month <= 12; month++) {
      // Random walk with drift - ensure more realistic bounds
      const monthlyTrend = trend / 12;
      const monthlyVolatility = volatility / Math.sqrt(12);

      // Use Box-Muller transform for normal distribution with seeded random
      const u1 = seededRandom();
      const u2 = seededRandom();
      const normalRandom = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);

      const monthlyReturn = monthlyTrend + monthlyVolatility * normalRandom;
      currentValue = currentValue * (1 + monthlyReturn);

      // Prevent values from going too extreme
      currentValue = Math.max(currentValue, baseValue * 0.2);
      currentValue = Math.min(currentValue, baseValue * 20);

      const date = `${year}-${String(month).padStart(2, '0')}-01`;
      data.push({ date, value: currentValue });
    }
  }

  return data;
}

/**
 * Calculate the real value (adjusted for inflation)
 * @param nominalValue - The nominal value
 * @param inflationRate - Annual inflation rate
 * @param years - Number of years
 * @returns Real value adjusted for inflation
 */
export function calculateRealValue(
  nominalValue: number,
  inflationRate: number,
  years: number
): number {
  return nominalValue / Math.pow(1 + inflationRate, years);
}

/**
 * Format number as currency
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format number as percentage
 */
export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(2)}%`;
}
