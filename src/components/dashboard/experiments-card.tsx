import { experiments } from "@/lib/dashboard-data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function ExperimentsCard() {
  return (
    <Card className="rounded-[30px] p-6">
      <div className="flex items-start justify-between gap-4">
        <div><div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Sleep experiments</div><h3 className="mt-2 text-[34px] font-semibold">睡眠实验室</h3></div>
        <Badge>P2 Growth</Badge>
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        {experiments.map((item) => (
          <div key={item.title} className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
            <Badge className="mb-4" variant="neutral">{item.tag}</Badge>
            <div className="text-[22px] font-semibold">{item.title}</div>
            <p className="mt-3 text-lg leading-8 text-slate-500">{item.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
