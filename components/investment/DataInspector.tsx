import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
// import { ScrollArea } from "@/components/ui/scroll-area";
import { getMarketDataStats } from "@/lib/data-processing";

export default function DataInspector() {
  const stats = getMarketDataStats();

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>📊 데이터 분석 상세 (Raw Data Info)</CardTitle>
        <CardDescription>
          시뮬레이션에 사용된 실제 과거 시장 데이터의 상세 정보입니다. 
          자산별로 데이터 수집 시작 시점이 달라 결과에 영향을 줄 수 있습니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>자산명</TableHead>
              <TableHead>티커 (Symbol)</TableHead>
              <TableHead>데이터 시작일</TableHead>
              <TableHead>데이터 종료일</TableHead>
              <TableHead className="text-right">데이터 개수 (월)</TableHead>
              <TableHead className="text-right">10년 윈도우 수</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stats.map((stat) => (
              <TableRow key={stat.id}>
                <TableCell className="font-medium">{stat.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{stat.ticker}</Badge>
                </TableCell>
                <TableCell>{stat.startDate}</TableCell>
                <TableCell>{stat.endDate}</TableCell>
                <TableCell className="text-right">{stat.totalMonths}개월</TableCell>
                <TableCell className="text-right">{stat.validWindows}개</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-sm text-yellow-800">
          <p className="font-semibold mb-2">⚠️ 분석 주의사항</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>QLD (나스닥 2배)</strong>는 2006년부터 데이터가 존재하여, 
              <strong>닷컴 버블(2000년)</strong>과 같은 대폭락장이 포함된 NASDAQ(1995년~) 데이터에 비해 
              <span className="font-bold text-red-600">상대적으로 성과가 과대평가</span>되었을 수 있습니다.
            </li>
            <li>
              데이터 기간이 길수록 더 많은 경제 위기와 호황을 포함하므로, 
              <strong>10년 윈도우 수</strong>가 많을수록 더 신뢰도 높은 &apos;중간값&apos;을 보여줍니다.
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
