import { trendBars } from "@/lib/dashboard-data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function TrendSnapshotCard() {
  return (
    <Card className="rounded-[30px] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Trend snapshot</div>
          <h3 className="mt-2 text-[34px] font-semibold">7 日恢复趋势</h3>
        </div>
        <Badge>Stable Up</Badge>
      </div>
      <div className="mt-6 grid h-48 grid-cols-7 items-end gap-3">
        {trendBars.map((bar) => (
          <div key={bar.day} className="flex h-full flex-col items-center justify-end gap-3">
            <div className={`w-full max-w-[34px] rounded-t-2xl rounded-b-md bg-gradient-to-b from-brand-100 to-blue-700 ${bar.highlight ? "from-lime-300 to-brand-500" : ""} ${bar.bar}`} />
            <span className="text-sm text-slate-400">{bar.day}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-[22px] border border-slate-200 bg-slate-50 p-4">
        <div className="text-[22px] font-semibold text-slate-800">本周恢复高点出现在周四和昨晚</div>
        <p className="mt-2 text-lg leading-8 text-slate-500">最明显的改善来自更早结束晚间训练，以及更低的睡前刺激暴露。</p>
      </div>
    </Card>
  );
}
