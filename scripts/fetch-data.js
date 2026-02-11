const { default: YahooFinance } = require('yahoo-finance2');
const yahooFinance = new YahooFinance();
const fs = require('fs');
const path = require('path');

const TICKERS = {
  kospi: '^KS11',
  kosdaq: '^KQ11',
  sp500: '^GSPC',
  nasdaq: '^IXIC',
  qld: 'QLD'
};

/* Suppress some warnings from yahoo-finance2 if any */
// yahooFinance.suppressNotices(['yahooSurvey']);

async function fetchData() {
  const dataset = {};
  const startDate = '1995-01-01'; // 30 years is good
  const today = new Date().toISOString().split('T')[0];

  console.log('Fetching market data...');

  for (const [key, ticker] of Object.entries(TICKERS)) {
    try {
      console.log(`Fetching ${key} (${ticker})...`);
      const result = await yahooFinance.historical(ticker, {
        period1: startDate,
        period2: today,
        interval: '1mo'
      });
      
      // Transform to simplified format
      dataset[key] = result.map(quote => ({
        date: quote.date.toISOString().split('T')[0],
        value: quote.close
      }));
      
      console.log(`  > Success: ${result.length} records`);
    } catch (err) {
      console.error(`  > Failed to fetch ${key}:`, err.message);
      // Generate fallback data if fetch fails
      dataset[key] = []; 
    }
  }

  const outputPath = path.join(__dirname, '../data/historical-market-data.json');
  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(outputPath, JSON.stringify(dataset, null, 2));
  console.log(`Data saved to ${outputPath}`);
}

fetchData();
