import { stageStats, timelineModes } from "@/lib/dashboard-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type TimelineProps = { mode: "today" | "best"; onModeChange: (mode: "today" | "best") => void };

export function SleepTimelineCard({ mode, onModeChange }: TimelineProps) {
  return (
    <Card className="rounded-[30px] p-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Sleep timeline</div>
          <h3 className="mt-2 text-[34px] font-semibold">睡眠分期时间轴</h3>
        </div>
        <div className="flex gap-3">
          <Button variant={mode === "today" ? "activeChip" : "chip"} onClick={() => onModeChange("today")}>昨夜</Button>
          <Button variant={mode === "best" ? "activeChip" : "chip"} onClick={() => onModeChange("best")}>个人最佳夜晚</Button>
        </div>
      </div>
      <div className="mt-6 flex h-20 gap-1">
        {timelineModes[mode].map((segment, index) => (
          <div key={`${mode}-${index}`} className={`basis-0 rounded-full ${segment}`} />
        ))}
      </div>
      <div className="mt-3 flex justify-between text-sm text-slate-400">
        <span>00:07</span><span>03:00</span><span>06:00</span><span>08:15</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
        {stageStats.map((stage) => (
          <div key={stage.label} className="inline-flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${stage.dot}`} />
            {stage.label}
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {stageStats.map((stage) => (
          <div key={stage.label} className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
            <div className="text-base font-semibold text-slate-400">{stage.label}</div>
            <div className="mt-2 text-[24px] font-semibold text-slate-800">{stage.value}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
