import { actionCards } from "@/lib/dashboard-data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function MorningActionCard() {
  return (
    <Card className="rounded-[30px] bg-gradient-to-b from-white to-slate-50 p-6">
      <div className="flex items-start justify-between gap-4">
        <div><div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Morning action panel</div><h3 className="mt-2 text-[34px] font-semibold">晨间行动建议</h3></div>
        <Badge variant="positive">Recovery Positive</Badge>
      </div>
      <div className="mt-5 space-y-4">
        {actionCards.map((item) => (
          <div key={item.title} className="rounded-[22px] border border-slate-200 bg-white p-5">
            <div className="text-base font-semibold text-slate-400">{item.label}</div>
            <div className="mt-2 text-[22px] font-semibold text-slate-800">{item.title}</div>
            <p className="mt-3 text-lg leading-8 text-slate-500">{item.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
