'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PiggyBank, Building2, TrendingUp, Coins } from 'lucide-react';
import type { FinancialConcept } from '@/types';

const concepts: FinancialConcept[] = [
  {
    id: 'why-invest',
    title: '왜 투자를 해야 할까요?',
    description: '물가는 계속 오르고, 돈의 가치는 시간이 지나면서 줄어들어요. 오늘의 1,000원과 10년 후의 1,000원은 살 수 있는 것이 달라요!',
    keyPoints: [
      '물가 상승: 물건 값이 계속 올라요',
      '돈의 가치 하락: 같은 돈으로 살 수 있는 것이 줄어들어요',
      '투자의 목표: 물가 상승률보다 더 많이 돈을 불리는 것!'
    ],
    icon: 'coins',
    color: 'blue'
  },
  {
    id: 'savings',
    title: '예금 (저축)',
    description: '은행에 돈을 맡기는 거예요. 가장 안전하지만, 이자가 적어서 물가 상승률을 따라가기 어려워요.',
    keyPoints: [
      '장점: 아주 안전해요, 언제든 찾을 수 있어요',
      '단점: 이자가 적어요 (보통 연 2-3%)',
      '추천: 비상금이나 단기 목돈'
    ],
    icon: 'piggy-bank',
    color: 'blue'
  },
  {
    id: 'bond',
    title: '개인투자용 국채 ⭐',
    description: '대한민국 정부에 돈을 빌려주고 이자를 받는 거예요. 정부가 보장하니까 안전하고, 이자도 예금보다 높아요!',
    keyPoints: [
      '정부 보장: 원금이 100% 안전해요',
      '좋은 이자: 복리와 가산금리로 연 3-4% 정도',
      '세금 혜택: 만기까지 보유하면 세금을 적게 내요',
      '단점: 중간에 팔면 혜택이 사라져요 (10년/20년 투자)',
      '나의 국채: 현재 100만 원어치 보유 중!'
    ],
    icon: 'building',
    color: 'green'
  },
  {
    id: 'index-fund',
    title: '인덱스 펀드 (ETF)',
    description: '시장 전체를 사는 거예요! 한국(KOSPI), 미국(S&P500) 같은 큰 시장에 투자해요. 장기적으로 가장 좋은 투자 방법이에요.',
    keyPoints: [
      '분산 투자: 여러 회사에 동시에 투자해요',
      '장기 수익: 10년 이상 투자하면 평균 연 7-10%',
      '변동성: 단기적으로는 오르락내리락해요',
      '추천: 장기 투자 (10년 이상)'
    ],
    icon: 'trending-up',
    color: 'purple'
  }
];

const iconMap = {
  'coins': Coins,
  'piggy-bank': PiggyBank,
  'building': Building2,
  'trending-up': TrendingUp,
};

const colorMap = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
};

export default function ConceptExplanation() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-3 text-gray-900">
          투자에 대해 알아볼까요? 📚
        </h2>
        <p className="text-gray-600">
          쉽고 재미있게 돈과 투자의 기초를 배워봐요!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {concepts.map((concept) => {
          const Icon = iconMap[concept.icon as keyof typeof iconMap];
          const colorClass = colorMap[concept.color as keyof typeof colorMap];

          return (
            <Card key={concept.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${colorClass}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl">{concept.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{concept.description}</p>
                <ul className="space-y-2">
                  {concept.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary mr-2 mt-0.5">•</span>
                      <span className="text-sm text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
