import { correlationSets } from "@/lib/dashboard-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type CorrelationProps = { range: "7" | "14" | "30"; onRangeChange: (range: "7" | "14" | "30") => void };

export function RoutineCorrelationCard({ range, onRangeChange }: CorrelationProps) {
  return (
    <Card className="rounded-[30px] p-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div><div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Routine correlation</div><h3 className="mt-2 text-[34px] font-semibold">睡前行为与睡眠结果</h3></div>
        <div className="flex gap-3">
          {(["7", "14", "30"] as const).map((item) => (
            <Button key={item} variant={range === item ? "activeChip" : "chip"} onClick={() => onRangeChange(item)}>{item} 天</Button>
          ))}
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {correlationSets[range].map((item) => (
          <div key={item.label} className="grid gap-3 xl:grid-cols-[120px_1fr_140px] xl:items-center">
            <div className="text-lg font-semibold text-slate-500">{item.label}</div>
            <div className="h-3 rounded-full bg-slate-100"><div className={`h-3 rounded-full bg-gradient-to-r from-brand-100 to-blue-800 ${item.width}`} /></div>
            <div className="text-base text-slate-500 xl:text-right">{item.text}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
