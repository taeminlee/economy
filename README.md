# 주니어 부자 사전 (Junior Wealth Wiki)

초등학교 5학년 학생들을 위한 경제와 투자 학습 웹 애플리케이션입니다.

## 프로젝트 개요

이 프로젝트는 초등학생들이 경제와 투자의 개념을 쉽게 이해하고, 장기 투자의 중요성을 시각적으로 체험할 수 있도록 만들어진 교육용 웹 애플리케이션입니다.

**핵심 메시지**: "성공적인 투자는 장기투자이며, 물가상승률을 이기는 것이 목표다."

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI (Radix UI 기반)
- **Charts**: Recharts
- **Deployment**: Vercel

## 주요 기능

### 1. 투자 개념 설명
- 물가 상승과 화폐 가치 하락에 대한 쉬운 설명
- 주요 금융 상품 소개 (예금, 채권, 국채, 인덱스 펀드)
- 초등학생 눈높이에 맞춘 친근한 용어 사용

### 2. 인터랙티브 투자 시뮬레이터
- 100만 원을 10년 동안 투자했을 때의 결과 시각화
- 다양한 투자 시나리오 비교:
  - 기준선: 물가 상승률, 최저임금 상승률
  - 안전 자산: 현금, 예금, 개인투자용 국채
  - 주식 투자: KOSPI, KOSDAQ, S&P500, NASDAQ, QLD
- 체크박스로 시나리오 선택하여 비교
- 마우스 오버 시 상세 수치 표시

### 3. 시각적 데이터 표현
- 확정 수익률: 실선으로 표시
- 기준선: 점선으로 표시
- 주식 투자: 과거 데이터 기반 최소/최대/중간값 범위로 표시

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 서버 실행

```bash
npm start
```

## 프로젝트 구조

```
/economy
├── app/
│   ├── layout.tsx              # 루트 레이아웃
│   ├── page.tsx                # 홈 페이지
│   ├── investment/
│   │   └── page.tsx            # 투자 시뮬레이터 페이지
│   └── globals.css             # 전역 스타일
├── components/
│   ├── ui/                     # Shadcn UI 컴포넌트
│   └── investment/
│       ├── ConceptExplanation.tsx
│       ├── ComparisonChart.tsx
│       └── ScenarioSelector.tsx
├── lib/
│   ├── utils.ts                # 유틸리티 함수
│   ├── constants.ts            # 상수 정의
│   ├── financial-calculations.ts
│   └── data-processing.ts
├── types/
│   └── index.ts                # TypeScript 타입 정의
└── docs/
    ├── CLAUDE.md               # 상세 설계 문서
    ├── project_blueprint.md    # 프로젝트 청사진
    └── 개인투자용_국채.md       # 국채 참고 자료
```

## 설계 문서

상세한 설계 문서는 [docs/CLAUDE.md](docs/CLAUDE.md)에서 확인할 수 있습니다.

## 주요 계산 로직

### 복리 계산
모든 투자 수익은 연단위 복리(Annual Compounding)를 기준으로 계산됩니다.

```typescript
Value(t) = Principal × (1 + AnnualRate)^t
```

### 슬라이딩 윈도우 분석
주식 지수의 과거 데이터에서 여러 10년 구간을 추출하여 최소/중간/최대 수익률을 계산합니다.

## 교육적 목표

1. **장기 투자의 중요성**: 복리의 힘과 시간의 가치 이해
2. **물가 상승 이해**: 돈의 실질 가치 변화 체험
3. **분산 투자**: 인덱스 펀드를 통한 리스크 분산
4. **변동성 이해**: 단기 변동과 장기 추세의 차이 학습

## 향후 개선 사항

- [ ] 실제 API를 통한 실시간 데이터 연동
- [ ] 사용자 포트폴리오 추적 기능
- [ ] 퀴즈/게임 요소 추가
- [ ] 다국어 지원
- [ ] 추가 금융 상품 (부동산, 금 등)

## 배포

이 프로젝트는 Vercel에 배포하도록 설계되었습니다.

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

## 라이선스

Educational purposes only.

## 문의

프로젝트에 대한 문의사항이나 제안사항이 있으시면 이슈를 등록해주세요.

---

**만든 날짜**: 2026-02-11
**버전**: 1.0.0
