'use client';

import React, { useState, useMemo } from 'react';
import ConceptExplanation from '@/components/investment/ConceptExplanation';
import ScenarioSelector from '@/components/investment/ScenarioSelector';
import ComparisonChart from '@/components/investment/ComparisonChart';
import DataInspector from '@/components/investment/DataInspector';
import { generateChartData } from '@/lib/data-processing';
import { CHART_COLORS } from '@/lib/constants';
import type { Scenario } from '@/types';

const initialScenarios: Scenario[] = [
  {
    id: 'inflation',
    name: '물가 상승률 (실제)',
    description: '지난 10년(2015-2025) 실제 추세',
    color: CHART_COLORS.inflation,
    enabled: false,
    type: 'baseline',
  },
  {
    id: 'minWage',
    name: '최저임금 상승률',
    description: '10년 평균 4.5%',
    color: CHART_COLORS.minWage,
    enabled: false,
    type: 'baseline',
  },
  {
    id: 'cash',
    name: '현금 보유',
    description: '은행에 안 맡기고 집에 보관',
    color: CHART_COLORS.cash,
    enabled: true,
    type: 'fixed',
  },
  {
    id: 'savings',
    name: '예금',
    description: '은행 정기예금 3.25%',
    color: CHART_COLORS.savings,
    enabled: false,
    type: 'fixed',
  },
  {
    id: 'bond',
    name: '개인투자용 국채 ⭐',
    description: '10년물, 복리 3.52% (+1.00%)',
    color: CHART_COLORS.bond,
    enabled: false,
    type: 'fixed',
  },
  {
    id: 'kospi',
    name: 'KOSPI (코스피)',
    description: '한국 대표 주식시장',
    color: CHART_COLORS.kospi,
    enabled: false,
    type: 'variable',
  },
  {
    id: 'kosdaq',
    name: 'KOSDAQ (코스닥)',
    description: '한국 벤처/중소기업 시장',
    color: CHART_COLORS.kosdaq,
    enabled: false,
    type: 'variable',
  },
  {
    id: 'sp500',
    name: 'S&P 500',
    description: '미국 대표 500개 기업',
    color: CHART_COLORS.sp500,
    enabled: false,
    type: 'variable',
  },
  {
    id: 'nasdaq',
    name: 'NASDAQ',
    description: '미국 기술주 중심 시장',
    color: CHART_COLORS.nasdaq,
    enabled: false,
    type: 'variable',
  },
  {
    id: 'qld',
    name: 'QLD (나스닥 2배)',
    description: '나스닥의 2배 수익/손실',
    color: CHART_COLORS.qld,
    enabled: false,
    type: 'variable',
  },
];

export default function InvestmentPage() {
  const [scenarios, setScenarios] = useState<Scenario[]>(initialScenarios);

  const chartData = useMemo(() => generateChartData(), []);

  const handleToggleScenario = (id: string) => {
    setScenarios((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">
          💎 투자 시뮬레이터
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          100만 원을 10년 동안 투자하면 어떻게 될까요?
          <br />
          다양한 투자 방법을 비교해보고, 장기 투자의 힘을 느껴보세요!
        </p>
      </div>

      {/* Concept Explanation Section */}
      <section className="mb-12">
        <ConceptExplanation />
      </section>

      {/* Interactive Simulator Section */}
      <section className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-3 text-gray-900">
            📊 투자 비교 시뮬레이터
          </h2>
          <p className="text-gray-600">
            아래에서 비교하고 싶은 투자 방법을 선택해보세요!
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <ScenarioSelector
              scenarios={scenarios}
              onToggle={handleToggleScenario}
            />
          </div>
          <div className="lg:col-span-3">
            <ComparisonChart data={chartData} scenarios={scenarios} />
            <DataInspector />
          </div>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 md:p-12">
        <h3 className="text-2xl font-bold mb-6 text-center text-gray-900">
          🎯 중요한 포인트!
        </h3>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h4 className="font-bold text-lg mb-2 text-green-700">✅ 장기 투자의 힘</h4>
            <p className="text-gray-600 text-sm">
              10년 이상 꾸준히 투자하면 물가 상승률을 이기고 돈을 불릴 수 있어요.
              복리의 힘이 시간이 지날수록 크게 나타나요!
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h4 className="font-bold text-lg mb-2 text-blue-700">📈 분산 투자</h4>
            <p className="text-gray-600 text-sm">
              한 곳에만 투자하지 말고 여러 곳에 나눠서 투자하면 위험을 줄일 수 있어요.
              인덱스 펀드가 분산 투자의 좋은 예시예요!
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h4 className="font-bold text-lg mb-2 text-purple-700">🎢 변동성 이해하기</h4>
            <p className="text-gray-600 text-sm">
              주식은 오르락내리락해요. 하지만 장기적으로는 우상향하는 경향이 있어요.
              단기적인 하락에 놀라지 말고 꾸준히 투자해요!
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h4 className="font-bold text-lg mb-2 text-orange-700">⭐ 안전한 시작</h4>
            <p className="text-gray-600 text-sm">
              처음 투자한다면 개인투자용 국채나 예금처럼 안전한 상품부터 시작해보세요.
              익숙해지면 조금씩 주식 투자도 시도해보세요!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
