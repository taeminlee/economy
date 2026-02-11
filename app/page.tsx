import Link from "next/link";
import { ArrowRight, TrendingUp, PiggyBank, Building2 } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
          돈과 친구가 되는 첫걸음! 🌟
        </h2>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          초등학생 눈높이에 맞춘 경제와 투자 이야기.
          <br />
          장기 투자가 왜 중요한지 함께 알아봐요!
        </p>
        <Link
          href="/investment"
          className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:bg-primary/90 transition shadow-lg"
        >
          투자 시뮬레이터 시작하기
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </section>

      {/* Key Message */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 md:p-12 mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">
            성공적인 투자는 장기투자!
          </h3>
          <p className="text-lg text-gray-700">
            물가는 계속 오르고 돈의 가치는 시간이 지나면서 줄어들어요.
            <br />
            그래서 우리는 <span className="font-bold text-primary">물가 상승률을 이기는 것</span>이 목표예요!
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="mb-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
          무엇을 배울 수 있나요?
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <PiggyBank className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-gray-900">예금과 저축</h4>
            <p className="text-gray-600">
              은행에 돈을 맡기면 어떻게 될까요? 안전하지만 수익이 적어요.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Building2 className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-gray-900">국채 투자</h4>
            <p className="text-gray-600">
              정부에 돈을 빌려주면 이자를 받을 수 있어요. 안전하고 수익도 괜찮아요!
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-gray-900">인덱스 펀드</h4>
            <p className="text-gray-600">
              시장 전체를 사는 것! 장기 투자에 가장 좋은 방법이에요.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary rounded-2xl p-8 md:p-12 text-center text-white">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">
          지금 바로 시작해보세요!
        </h3>
        <p className="text-lg mb-6 opacity-90">
          10년 후의 내 자산은 어떻게 변할까요?
          <br />
          다양한 투자 방법을 비교해보세요!
        </p>
        <Link
          href="/investment"
          className="inline-flex items-center px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          투자 시뮬레이터로 가기
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </section>
    </div>
  );
}
