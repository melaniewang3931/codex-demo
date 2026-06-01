import { windDownSteps } from "@/lib/dashboard-data";
import { Card } from "@/components/ui/card";

export function WindDownCard() {
  return (
    <Card className="rounded-[30px] bg-gradient-to-b from-slate-50 to-white p-6">
      <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Wind down coach</div>
      <h3 className="mt-2 text-[34px] font-semibold">今晚入睡窗口 22:20 - 23:00</h3>
      <div className="mt-5 space-y-4">
        {windDownSteps.map((item) => (
          <div key={item.time} className="grid grid-cols-[72px_1fr] gap-3 border-b border-slate-200 pb-4 last:border-b-0 last:pb-0">
            <div className="text-base font-semibold text-slate-400">{item.time}</div>
            <div><div className="text-[22px] font-semibold text-slate-800">{item.title}</div><p className="mt-2 text-lg leading-8 text-slate-500">{item.body}</p></div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-[22px] border border-slate-200 bg-white p-5">
        <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Why it matters</div>
        <p className="mt-3 text-lg leading-8 text-slate-500">竞品大多只告诉用户应该早点睡，这个模块把建议变成具体可执行的节奏，让睡眠从被动记录转成主动引导。</p>
      </div>
    </Card>
  );
}
