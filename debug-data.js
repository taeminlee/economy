const fs = require('fs');
const path = require('path');
// const { calculateSlidingWindow } = require('./lib/financial-calculations'); 

// I need a JS version or just inline the logic for testing

const INITIAL_INVESTMENT = 100;

function calculateSlidingWindowTest(
  historicalData,
  windowSize = 10
) {
  // Sort data by date
  const sortedData = [...historicalData].sort((a, b) =>
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  console.log(`Total data points: ${sortedData.length}`);
  if (sortedData.length > 0) {
    console.log(`First date: ${sortedData[0].date}, Last date: ${sortedData[sortedData.length-1].date}`);
  }

  // Calculate annual returns for each possible window
  const windows = [];

  // Need at least windowSize years of data
  const requiredMonths = windowSize * 12;
  console.log(`Required months: ${requiredMonths}`);

  let validWindows = 0;

  for (let i = 0; i <= sortedData.length - requiredMonths; i += 12) {
    const windowData = sortedData.slice(i, i + requiredMonths);
    if (windowData.length < requiredMonths) continue;

    const yearlyReturns = [INITIAL_INVESTMENT]; // Year 0 starts at 100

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
      validWindows++;
    }
  }

  console.log(`Valid windows found: ${validWindows}`);

  // Calculate min/median/max for each year
  const results = [];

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

try {
  const dataPath = path.join(__dirname, 'data/historical-market-data.json');
  const rawData = fs.readFileSync(dataPath, 'utf8');
  const data = JSON.parse(rawData);
  
  console.log('Keys in data:', Object.keys(data));
  const kospi = data.kospi;
  
  if (!kospi) {
    console.error('KOSPI data missing');
  } else {
    console.log('Processing QLD...');
    const qld = data.qld;
    const result = calculateSlidingWindowTest(qld, 10);
    console.log('Result for last year (year 10):', result[10]);
  }

} catch (e) {
  console.error(e);
}
