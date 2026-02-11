'use client';

import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Scenario } from '@/types';

interface ScenarioSelectorProps {
  scenarios: Scenario[];
  onToggle: (id: string) => void;
}

export default function ScenarioSelector({ scenarios, onToggle }: ScenarioSelectorProps) {
  const baselineScenarios = scenarios.filter(s => s.type === 'baseline');
  const fixedScenarios = scenarios.filter(s => s.type === 'fixed');
  const variableScenarios = scenarios.filter(s => s.type === 'variable');

  const renderScenarioGroup = (title: string, items: Scenario[]) => (
    <div className="mb-6 last:mb-0">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">{title}</h4>
      <div className="space-y-3">
        {items.map((scenario) => (
          <label
            key={scenario.id}
            className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition"
          >
            <Checkbox
              checked={scenario.enabled}
              onCheckedChange={() => onToggle(scenario.id)}
            />
            <div className="flex items-center space-x-2 flex-1">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: scenario.color }}
              />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">
                  {scenario.name}
                </div>
                <div className="text-xs text-gray-500">
                  {scenario.description}
                </div>
              </div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">비교할 투자 방법 선택</CardTitle>
      </CardHeader>
      <CardContent>
        {renderScenarioGroup('📊 기준선', baselineScenarios)}
        {renderScenarioGroup('💰 안전 자산', fixedScenarios)}
        {renderScenarioGroup('📈 주식 투자', variableScenarios)}
      </CardContent>
    </Card>
  );
}
