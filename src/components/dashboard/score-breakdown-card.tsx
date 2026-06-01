import { breakdownItems, evidenceItems } from "@/lib/dashboard-data";
import { Card } from "@/components/ui/card";

export function ScoreBreakdownCard() {
  return (
    <Card className="grid gap-4 rounded-[30px] p-6 xl:grid-cols-[minmax(0,1.2fr)_0.8fr]">
      <div>
        <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Score breakdown</div>
        <h3 className="mt-2 text-[34px] font-semibold">为什么是 88 分</h3>
        <div className="mt-6 space-y-4">
          {breakdownItems.map((item) => (
            <div key={item.title} className="grid gap-3 md:grid-cols-[68px_1fr]">
              <div className="mt-2 h-2.5 rounded-full bg-slate-200"><div className={`h-2.5 rounded-full ${item.fill}`} /></div>
              <div><div className="text-[22px] font-semibold">{item.title}</div><p className="mt-2 text-lg leading-8 text-slate-500">{item.body}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
        <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Evidence</div>
        <ul className="mt-4 space-y-3 pl-5 text-lg leading-8 text-slate-500">
          {evidenceItems.map((item) => <li key={item} className="list-disc">{item}</li>)}
        </ul>
      </div>
    </Card>
  );
}
