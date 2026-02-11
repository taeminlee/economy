import {
  calculateCompoundGrowth,
  generateMockHistoricalData,
  calculateSlidingWindow,
} from '@/lib/financial-calculations';
import {
  INITIAL_INVESTMENT,
  SIMULATION_YEARS,
  INFLATION_RATE,
  MIN_WAGE_GROWTH,
  SAVINGS_RATE,
  BOND_TOTAL_RATE,
} from '@/lib/constants';
import historicalMarketData from '@/data/historical-market-data.json';

export function getMarketDataStats() {
  const assets = [
    { id: 'kospi', name: 'KOSPI', ticker: '^KS11', data: historicalMarketData.kospi },
    { id: 'kosdaq', name: 'KOSDAQ', ticker: '^KQ11', data: historicalMarketData.kosdaq },
    { id: 'sp500', name: 'S&P 500', ticker: '^GSPC', data: historicalMarketData.sp500 },
    { id: 'nasdaq', name: 'NASDAQ', ticker: '^IXIC', data: historicalMarketData.nasdaq },
    { id: 'qld', name: 'QLD (나스닥 2배)', ticker: 'QLD', data: historicalMarketData.qld },
  ];

  return assets.map(asset => {
    const sortedData = [...asset.data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const startDate = sortedData.length > 0 ? sortedData[0].date : '-';
    const endDate = sortedData.length > 0 ? sortedData[sortedData.length - 1].date : '-';
    
    // Calculate how many 10-year windows are possible
    // Required months for 10 years = 120
    const windowSizeMonths = SIMULATION_YEARS * 12;
    // We step by 12 months (1 year) usually in our sliding window calc logic, 
    // but in calculating 'validWindows', the `calculateSlidingWindow` function does: 
    // for (let i = 0; i <= sortedData.length - requiredMonths; i += 12)
    // So roughly:
    const validWindows = sortedData.length >= windowSizeMonths 
      ? Math.floor((sortedData.length - windowSizeMonths) / 12) + 1 
      : 0;

    return {
      id: asset.id,
      name: asset.name,
      ticker: asset.ticker,
      startDate,
      endDate,
      totalMonths: sortedData.length,
      validWindows
    };
  });
}

export function generateChartData() {
  const years = Array.from({ length: SIMULATION_YEARS + 1 }, (_, i) => i);

  // Calculate fixed scenarios
  const cashValues = Array(SIMULATION_YEARS + 1).fill(INITIAL_INVESTMENT);
  const inflationValues = calculateCompoundGrowth(INITIAL_INVESTMENT, INFLATION_RATE, SIMULATION_YEARS);
  const minWageValues = calculateCompoundGrowth(INITIAL_INVESTMENT, MIN_WAGE_GROWTH, SIMULATION_YEARS);
  const savingsValues = calculateCompoundGrowth(INITIAL_INVESTMENT, SAVINGS_RATE, SIMULATION_YEARS);
  const bondValues = calculateCompoundGrowth(INITIAL_INVESTMENT, BOND_TOTAL_RATE, SIMULATION_YEARS);

  // Use real historical data instead of mock data
  const kospiData = historicalMarketData.kospi;
  const kosdaqData = historicalMarketData.kosdaq;
  const sp500Data = historicalMarketData.sp500;
  const nasdaqData = historicalMarketData.nasdaq;
  const qldData = historicalMarketData.qld;

  // Calculate sliding windows
  const kospiWindow = calculateSlidingWindow(kospiData, SIMULATION_YEARS);
  const kosdaqWindow = calculateSlidingWindow(kosdaqData, SIMULATION_YEARS);
  const sp500Window = calculateSlidingWindow(sp500Data, SIMULATION_YEARS);
  const nasdaqWindow = calculateSlidingWindow(nasdaqData, SIMULATION_YEARS);
  const qldWindow = calculateSlidingWindow(qldData, SIMULATION_YEARS);

  // Combine all data - flatten nested objects for Recharts
  return years.map((year) => {
    const kospiData = kospiWindow[year] || { min: INITIAL_INVESTMENT, median: INITIAL_INVESTMENT, max: INITIAL_INVESTMENT };
    const kosdaqData = kosdaqWindow[year] || { min: INITIAL_INVESTMENT, median: INITIAL_INVESTMENT, max: INITIAL_INVESTMENT };
    const sp500Data = sp500Window[year] || { min: INITIAL_INVESTMENT, median: INITIAL_INVESTMENT, max: INITIAL_INVESTMENT };
    const nasdaqData = nasdaqWindow[year] || { min: INITIAL_INVESTMENT, median: INITIAL_INVESTMENT, max: INITIAL_INVESTMENT };
    const qldData = qldWindow[year] || { min: INITIAL_INVESTMENT, median: INITIAL_INVESTMENT, max: INITIAL_INVESTMENT };

    return {
      year,
      cash: cashValues[year],
      inflation: inflationValues[year],
      minWage: minWageValues[year],
      savings: savingsValues[year],
      bond: bondValues[year],
      // Flatten index data for Recharts
      kospi_min: kospiData.min,
      kospi_median: kospiData.median,
      kospi_max: kospiData.max,
      kosdaq_min: kosdaqData.min,
      kosdaq_median: kosdaqData.median,
      kosdaq_max: kosdaqData.max,
      sp500_min: sp500Data.min,
      sp500_median: sp500Data.median,
      sp500_max: sp500Data.max,
      nasdaq_min: nasdaqData.min,
      nasdaq_median: nasdaqData.median,
      nasdaq_max: nasdaqData.max,
      qld_min: qldData.min,
      qld_median: qldData.median,
      qld_max: qldData.max,
    };
  });
}
