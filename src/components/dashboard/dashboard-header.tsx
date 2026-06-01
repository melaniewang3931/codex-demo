import { Button } from "@/components/ui/button";

export function DashboardHeader() {
  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
      <div>
        <div className="text-sm font-bold uppercase tracking-[0.18em] text-brand-500">Sleep dashboard</div>
        <h1 className="mt-2 text-[44px] font-semibold leading-[1.05] text-slate-800">Sleep intelligence workspace</h1>
        <p className="mt-3 max-w-3xl text-2xl leading-10 text-slate-500">
          昨夜睡眠、恢复判断、今日建议与长期趋势在一个桌面 dashboard 里闭环联动。
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="activeChip">Last night</Button>
        <Button variant="chip">7 days</Button>
        <Button variant="chip">30 days</Button>
      </div>
    </div>
  );
}
