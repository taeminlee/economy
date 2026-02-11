export interface Scenario {
  id: string;
  name: string;
  description: string;
  color: string;
  enabled: boolean;
  type: 'baseline' | 'fixed' | 'variable';
}

export interface ChartDataPoint {
  year: number;
  cash: number;
  inflation: number;
  minWage: number;
  savings: number;
  bond: number;
  kospi_min: number;
  kospi_median: number;
  kospi_max: number;
  kosdaq_min: number;
  kosdaq_median: number;
  kosdaq_max: number;
  sp500_min: number;
  sp500_median: number;
  sp500_max: number;
  nasdaq_min: number;
  nasdaq_median: number;
  nasdaq_max: number;
  qld_min: number;
  qld_median: number;
  qld_max: number;
}

export interface FinancialConcept {
  id: string;
  title: string;
  description: string;
  keyPoints: string[];
  icon: string;
  color: string;
}

export interface HistoricalDataPoint {
  date: string;
  value: number;
}

export interface SlidingWindowResult {
  year: number;
  min: number;
  median: number;
  max: number;
}
