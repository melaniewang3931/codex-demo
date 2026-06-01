import { decisions } from "@/lib/dashboard-data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function DecisionMatrixCard() {
  return (
    <Card className="rounded-[30px] p-6">
      <div className="flex items-start justify-between gap-4">
        <div><div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Decision matrix</div><h3 className="mt-2 text-[34px] font-semibold">今日训练与恢复决策台</h3></div>
        <Badge>Desktop synthesis</Badge>
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {decisions.map((item) => (
          <div key={item.title} className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
            <div className="text-base font-semibold text-slate-400">{item.label}</div>
            <div className="mt-2 text-[22px] font-semibold text-slate-800">{item.title}</div>
            <p className="mt-3 text-lg leading-8 text-slate-500">{item.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
