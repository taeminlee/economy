'use client';

import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  TooltipProps,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { ChartDataPoint, Scenario } from '@/types';
import { formatCurrency } from '@/lib/financial-calculations';

interface ComparisonChartProps {
  data: ChartDataPoint[];
  scenarios: Scenario[];
}

export default function ComparisonChart({ data, scenarios }: ComparisonChartProps) {
  const enabledScenarios = scenarios.filter(s => s.enabled);

  // Pre-process data to include range arrays for Area components
  const processedData = data.map(point => {
    const newPoint: ChartDataPoint & Record<string, unknown> = { ...point };
    scenarios.forEach(s => {
      if (s.type === 'variable') {
        const minKey = `${s.id}_min` as keyof ChartDataPoint;
        const maxKey = `${s.id}_max` as keyof ChartDataPoint;
        // Create [min, max] array for Area component
        if (typeof point[minKey] === 'number' && typeof point[maxKey] === 'number') {
          newPoint[`${s.id}_range`] = [point[minKey], point[maxKey]];
        }
      }
    });
    return newPoint;
  });

  // Calculate dynamic Y-axis domain based on enabled scenarios
  const getYAxisDomain = (): [number, number] => {
    if (enabledScenarios.length === 0) {
      return [0, 200]; // Default range if no scenarios enabled
    }

    let minValue = Infinity;
    let maxValue = -Infinity;

    processedData.forEach((point) => {
      enabledScenarios.forEach((scenario) => {
        if (scenario.type === 'variable') {
          const range = point[`${scenario.id}_range`] as [number, number] | undefined;
          if (range) {
            minValue = Math.min(minValue, range[0]);
            maxValue = Math.max(maxValue, range[1]);
          }
        } else {
          const value = point[scenario.id as keyof ChartDataPoint];
          if (typeof value === 'number') {
            minValue = Math.min(minValue, value);
            maxValue = Math.max(maxValue, value);
          }
        }
      });
    });

    // Add 10% padding
    const padding = (maxValue - minValue) * 0.1;
    return [
      Math.floor(Math.max(0, minValue - padding)),
      Math.ceil(maxValue + padding)
    ];
  };

  const yAxisDomain = getYAxisDomain();

  const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold mb-2">{label}년 후</p>
          {payload.map((entry, index: number) => {
            const dataKey = String(entry.dataKey);
            // Skip range areas in tooltip detailing (or handle them if needed)
            if (dataKey.endsWith('_range')) return null;

            const scenarioId = dataKey.replace('_median', '').replace('_min', '').replace('_max', '');
            const scenario = scenarios.find(s => s.id === scenarioId || s.id === dataKey);
            if (!scenario) return null;

            // Only show direct values or medians
            if (dataKey.endsWith('_min') || dataKey.endsWith('_max')) return null;

            const value = entry.value;
            // Handle array values (ranges) if they slip through, but we filtered _range
            if (Array.isArray(value)) return null;

            return (
              <div key={index} className="flex items-center justify-between gap-4 text-sm">
                <span className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: entry.color }}
                  />
                  {scenario.name}
                </span>
                <span className="font-medium">
                  {formatCurrency(value as number)}원
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>10년 투자 시뮬레이션</CardTitle>
        <CardDescription>
          100만 원을 투자했을 때 10년 후의 가치를 비교해봐요! (초기 투자금: 100)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={processedData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="year"
                label={{ value: '투자 기간 (년)', position: 'insideBottom', offset: -5 }}
              />
              <YAxis
                domain={yAxisDomain}
                tickFormatter={(value) => formatCurrency(value)}
                label={{ value: '자산 가치 (만원)', angle: -90, position: 'insideLeft', offset: 0 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ paddingTop: '20px' }}
                formatter={(value) => {
                   // Clean suffix for legend
                   const v = String(value);
                   // If it's the range area (which is hidden from legend anyway usually, but just in case)
                   if (v.endsWith('_range')) return ''; 
                   return v;
                }}
              />
              <defs>
                 <linearGradient id="gradient-opacity" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                   <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                 </linearGradient>
              </defs>
              {/* Render Areas first (background) */}
              {enabledScenarios.map((scenario) => {
                if (scenario.type === 'variable') {
                  return (
                    <Area
                      key={`${scenario.id}_range`}
                      type="monotone"
                      dataKey={`${scenario.id}_range`}
                      stroke="none"
                      fill={scenario.color}
                      fillOpacity={0.2}
                      name={`${scenario.name}`}
                      legendType="none"
                      isAnimationActive={false}
                    />
                  );
                }
                return null;
              })}

              {/* Render Lines on top */}
              {enabledScenarios.map((scenario) => {
                if (scenario.type === 'variable') {
                   return (
                      <Line
                        key={`${scenario.id}_median`}
                        type="monotone"
                        dataKey={`${scenario.id}_median`}
                        stroke={scenario.color}
                        strokeWidth={2.5}
                        dot={false}
                        name={scenario.name}
                        isAnimationActive={false}
                      />
                   );
                } else {
                  return (
                    <Line
                      key={scenario.id}
                      type="monotone"
                      dataKey={scenario.id}
                      stroke={scenario.color}
                      strokeWidth={scenario.type === 'baseline' ? 1.5 : 2.5}
                      dot={false}
                      strokeDasharray={scenario.type === 'baseline' ? '5 5' : '0'}
                      name={scenario.name}
                      isAnimationActive={false}
                    />
                  );
                }
              })}
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-sm mb-2 text-blue-900">💡 차트 읽는 법</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• <strong>실선</strong>: 예금, 국채 등 확정된 수익률</li>
            <li>• <strong>점선</strong>: 물가 상승률, 최저임금 등 기준선</li>
            <li>• <strong>색칠된 영역</strong>: 과거 데이터를 기반으로 한 예상 범위 (최소~최대)</li>
            <li>• <strong>중간 굵은 선</strong>: 예상되는 가장 일반적인 결과 (중간값)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
