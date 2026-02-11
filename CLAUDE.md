# Junior Wealth Wiki - Web Application Design Document

## 1. Project Overview

### 1.1 Purpose
Educational web application for 5th graders to learn about economics and long-term investment through interactive visualizations.

### 1.2 Core Message
"Successful investing is long-term investing, and the goal is to beat inflation."

### 1.3 Target Users
- Primary: Elementary school 5th graders (11-12 years old)
- Requirements: Simple terminology, intuitive UI, engaging interactions

### 1.4 Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI (Radix UI based)
- **Charts**: Recharts
- **Data Sources**: Yahoo Finance API, KOSIS (Korean Statistical Information Service)
- **Deployment**: Vercel

## 2. Architecture Design

### 2.1 Project Structure
```
/economy
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   ├── investment/
│   │   └── page.tsx               # Investment simulator page
│   ├── api/
│   │   ├── financial-data/
│   │   │   └── route.ts           # API route for fetching financial data
│   │   └── indicators/
│   │       └── route.ts           # API route for inflation, min wage data
│   └── globals.css                # Global styles
├── components/
│   ├── ui/                        # Shadcn UI components
│   ├── investment/
│   │   ├── InvestmentSimulator.tsx
│   │   ├── ComparisonChart.tsx
│   │   ├── ScenarioSelector.tsx
│   │   └── ConceptExplanation.tsx
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── lib/
│   ├── utils.ts                   # Utility functions
│   ├── financial-calculations.ts  # Investment calculation logic
│   ├── data-processing.ts         # Data processing and sliding window logic
│   └── constants.ts               # Constants (rates, colors, etc.)
├── data/
│   ├── historical-indices.json    # Pre-processed historical data
│   └── economic-indicators.json   # Inflation, min wage data
├── types/
│   └── index.ts                   # TypeScript type definitions
├── public/
│   └── images/                    # Static assets
└── package.json
```

### 2.2 Data Flow
1. **Build Time**: Fetch historical data from APIs, process sliding window calculations
2. **Static Generation**: Generate JSON files with pre-calculated data
3. **Runtime**: Client-side calculations for user interactions
4. **ISR (Optional)**: Daily revalidation for updated data

## 3. Feature Specifications

### 3.1 Investment Page Components

#### 3.1.1 Concept Explanation Section
**Purpose**: Educational content explaining investment basics

**Content Blocks**:
1. **Why Invest?**
   - Inflation explanation (with simple examples)
   - Currency value depreciation over time

2. **Financial Products**:
   - **Savings Deposits**: Safe but low returns
   - **Bonds**: Lending money to government/corporations
   - **Individual Investment Bonds (국채)**:
     - Government-backed, principal guaranteed
     - 10/20 year maturity
     - Compound interest + premium rate benefits
     - Tax benefits for maturity holders
     - Drawbacks: Low liquidity, loss of benefits on early redemption
   - **Index Funds (ETFs)**:
     - Investing in the entire market (KOSPI, S&P500)
     - Better for long-term investment than individual stocks

**UI Components**:
- Accordion or Tab-based layout
- Icons for each financial product
- Simple language with examples
- Highlight boxes for key points

#### 3.1.2 Interactive Investment Simulator

**Core Functionality**:
- Visualize investment outcomes over 10 years
- Initial capital: 100 (normalized base)
- Compare multiple scenarios simultaneously
- Interactive toggling of scenarios

**Chart Specifications**:
- **Library**: Recharts (LineChart, AreaChart)
- **X-axis**: Time period (0-10 years)
- **Y-axis**: Asset value (base 100)
- **Interactions**:
  - Checkbox controls for each scenario
  - Hover tooltip showing exact values
  - Legend with color coding
  - Responsive design for mobile

**Comparison Scenarios**:

1. **Baseline Indicators**:
   - **Inflation Rate (물가상승률)**: Last 10-year average CPI
     - Line: Red dotted line
     - Shows purchasing power decline

   - **Minimum Wage Growth (최저임금)**: Last 10-year average
     - Line: Orange dashed line
     - Reference for income growth

2. **Investment Scenarios**:
   - **Scenario 1 - Cash (현금)**:
     - Formula: Value = 100 (flat line)
     - Color: Gray
     - Shows value loss vs inflation

   - **Scenario 2 - Savings Deposit (예금)**:
     - Formula: Value(t) = 100 × (1 + r)^t
     - Rate (r): 10-year average base rate or COFIX
     - Color: Light blue

   - **Scenario 3 - Individual Investment Bond (개인투자용 국채)**:
     - Formula: Value(t) = 100 × (1 + r_base + r_premium)^t
     - Rate: Surface rate + premium rate (e.g., 3.69%)
     - Compound interest applied annually
     - Color: Green
     - Special note: "You own 1 million won of this!"

   - **Scenario 4-8 - Index Funds (인덱스 펀드)**:
     - **Indices**: KOSPI, KOSDAQ, S&P500, NASDAQ, QLD (2x NASDAQ)
     - **Sliding Window Logic**:
       - Extract multiple 10-year periods from historical data
       - Calculate: Min, Median, Max returns for each year
       - Visualize as area chart (range) + median line
     - **Colors**:
       - KOSPI: Blue
       - KOSDAQ: Purple
       - S&P500: Dark blue
       - NASDAQ: Teal
       - QLD: Pink/Red
     - **Area Chart**: Shows volatility and range of outcomes

### 3.2 Calculation Logic

#### 3.2.1 Compound Interest Formula
```typescript
function calculateCompoundGrowth(
  principal: number,
  annualRate: number,
  years: number
): number[] {
  const values = [principal];
  for (let year = 1; year <= years; year++) {
    values.push(principal * Math.pow(1 + annualRate, year));
  }
  return values;
}
```

#### 3.2.2 Sliding Window Analysis
```typescript
interface SlidingWindowResult {
  year: number;
  min: number;
  median: number;
  max: number;
}

function calculateSlidingWindow(
  historicalData: { date: string; value: number }[],
  windowSize: number = 10
): SlidingWindowResult[] {
  // Extract all possible 10-year windows
  // Calculate returns for each window
  // Aggregate min/median/max for each year
  // Return normalized to base 100
}
```

#### 3.2.3 Data Normalization
- All values normalized to base 100 (initial investment)
- Consistent time scale (0-10 years)
- Annual compounding for all scenarios

### 3.3 Component Design

#### 3.3.1 ScenarioSelector Component
```typescript
interface Scenario {
  id: string;
  name: string;
  description: string;
  color: string;
  enabled: boolean;
  type: 'baseline' | 'fixed' | 'variable';
}

// Features:
// - Checkbox list with color indicators
// - Toggle all scenarios
// - Group by category (baseline, fixed income, equity)
```

#### 3.3.2 ComparisonChart Component
```typescript
interface ChartData {
  year: number;
  [scenarioId: string]: number | { min: number; median: number; max: number };
}

// Features:
// - Dynamic line/area rendering based on selected scenarios
// - Responsive tooltip with formatted values
// - Legend with color mapping
// - Mobile-optimized touch interactions
```

#### 3.3.3 ConceptExplanation Component
```typescript
interface FinancialConcept {
  id: string;
  title: string;
  description: string;
  keyPoints: string[];
  icon: string;
  color: string;
}

// Features:
// - Expandable sections
// - Visual icons
// - Simple language for kids
// - Interactive examples
```

## 4. Data Strategy

### 4.1 Static Data Generation
- **When**: Build time or daily ISR
- **Why**:
  - Avoid rate limiting from free APIs
  - Reduce client-side computation
  - Faster page loads
  - Consistent educational content

### 4.2 Data Sources

#### 4.2.1 Economic Indicators
- **Inflation (CPI)**: KOSIS API or manual data entry
- **Minimum Wage**: Manual data from government sources
- **Base Interest Rate**: Bank of Korea historical data

#### 4.2.2 Market Indices
- **Yahoo Finance API**: For KOSPI, KOSDAQ, S&P500, NASDAQ
- **Alternative**: Alpha Vantage, Finnhub
- **Data Range**: Last 20-30 years (minimum for sliding window)
- **Format**: Daily or monthly close prices

### 4.3 Data Processing Pipeline
1. **Fetch**: Get raw historical data from APIs
2. **Clean**: Remove missing values, handle stock splits
3. **Calculate**: Apply sliding window analysis
4. **Aggregate**: Generate min/median/max returns
5. **Store**: Save to JSON in `/data` directory
6. **Version**: Track data update timestamp

## 5. UI/UX Design

### 5.1 Design System

#### 5.1.1 Color Palette
- **Primary**: Blue (#3B82F6) - Trust, stability
- **Secondary**: Green (#10B981) - Growth, success
- **Accent**: Yellow (#F59E0B) - Energy, optimism
- **Danger**: Red (#EF4444) - Risk, loss
- **Neutral**: Gray scale for text and backgrounds

#### 5.1.2 Typography
- **Font**: Pretendard or Noto Sans KR
- **Sizes**:
  - Heading 1: 2.5rem (40px) - Bold
  - Heading 2: 2rem (32px) - Bold
  - Heading 3: 1.5rem (24px) - Semibold
  - Body: 1rem (16px) - Regular
  - Caption: 0.875rem (14px) - Regular

#### 5.1.3 Spacing
- Base unit: 4px (0.25rem)
- Component padding: 16px (1rem)
- Section spacing: 48px (3rem)
- Button height: 44px (minimum touch target)

### 5.2 Accessibility
- **Color Contrast**: WCAG AA standard minimum
- **Touch Targets**: Minimum 44×44px for mobile
- **Keyboard Navigation**: Full keyboard support
- **ARIA Labels**: Proper labeling for screen readers
- **Error Messages**: Clear and actionable

### 5.3 Responsive Design
- **Mobile First**: Design for 360px width minimum
- **Breakpoints**:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Chart Adaptations**:
  - Reduce data points on mobile
  - Simplified legend
  - Touch-optimized interactions

## 6. Implementation Phases

### Phase 1: Project Setup
- Initialize Next.js project with TypeScript
- Install dependencies (Tailwind, Shadcn UI, Recharts)
- Set up folder structure
- Configure TypeScript and ESLint

### Phase 2: Data Infrastructure
- Create data fetching utilities
- Implement financial calculation functions
- Build sliding window analysis logic
- Generate static data files

### Phase 3: Core Components
- Build ConceptExplanation component
- Implement ScenarioSelector component
- Create ComparisonChart component
- Develop InvestmentSimulator (parent component)

### Phase 4: Integration & Styling
- Integrate components in investment page
- Apply Tailwind styling
- Implement responsive design
- Add animations and transitions

### Phase 5: Testing & Optimization
- Test calculations accuracy
- Verify chart interactions
- Check mobile responsiveness
- Optimize performance
- Test accessibility

### Phase 6: Deployment
- Configure Vercel deployment
- Set up environment variables
- Enable ISR if needed
- Deploy and test production

## 7. Key Implementation Notes

### 7.1 Important Calculations
- All returns must be annualized
- Compound interest applied consistently
- Individual Investment Bond includes premium rate
- Index funds show historical range, not projections

### 7.2 Educational Content
- Use simple analogies (e.g., "investing is like planting a tree")
- Avoid jargon or explain in kid-friendly terms
- Highlight the personal connection (kid owns 1M won bond)
- Emphasize long-term thinking

### 7.3 Performance Considerations
- Memoize calculation results
- Lazy load chart components
- Use React.memo for expensive components
- Debounce chart updates on scenario toggles

### 7.4 Future Enhancements
- Add more financial products (real estate, gold)
- Include inflation calculator
- Add quiz/game elements
- Support multiple languages
- Track user's own portfolio

## 8. Testing Strategy

### 8.1 Unit Tests
- Financial calculation functions
- Data processing utilities
- Component rendering

### 8.2 Integration Tests
- Chart data flow
- Scenario toggling
- API routes

### 8.3 E2E Tests
- Complete user journey
- Mobile interactions
- Chart interactions

### 8.4 Manual Testing
- Visual design verification
- Accessibility testing
- Cross-browser compatibility
- Performance profiling

## 9. Success Metrics

### 9.1 Technical Metrics
- Page load time < 2 seconds
- Lighthouse score > 90
- Zero console errors
- Mobile responsive on all devices

### 9.2 User Experience Metrics
- Chart interactions work smoothly
- All scenarios can be compared
- Educational content is readable
- Clear visual differentiation between scenarios

## 10. Deployment Checklist

- [ ] All environment variables configured
- [ ] Data files generated and committed
- [ ] Meta tags and SEO configured
- [ ] Favicon and app icons added
- [ ] Error boundaries implemented
- [ ] Analytics integrated (optional)
- [ ] Vercel deployment configured
- [ ] Domain configured (if applicable)
- [ ] Production build tested
- [ ] Mobile testing completed

## 11. Maintenance Plan

### 11.1 Regular Updates
- **Quarterly**: Update historical market data
- **Annually**: Update inflation and minimum wage data
- **As needed**: Update bond rates when new issues released

### 11.2 Content Updates
- Review educational content for accuracy
- Update examples to stay relevant
- Add new features based on user feedback

---

**Document Version**: 1.0
**Last Updated**: 2026-02-11
**Project Status**: Ready for Implementation
