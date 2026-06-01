import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type CheckinProps = { state: "sharp" | "steady" | "flat"; copy: string; onChange: (value: "sharp" | "steady" | "flat") => void };

export function MorningCheckinCard({ state, copy, onChange }: CheckinProps) {
  return (
    <Card className="rounded-[30px] bg-gradient-to-b from-white to-slate-50 p-6">
      <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Morning check-in</div>
      <h3 className="mt-2 text-[34px] font-semibold">3 秒晨间自评</h3>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant={state === "sharp" ? "activeChip" : "chip"} onClick={() => onChange("sharp")}>清醒</Button>
        <Button variant={state === "steady" ? "activeChip" : "chip"} onClick={() => onChange("steady")}>一般</Button>
        <Button variant={state === "flat" ? "activeChip" : "chip"} onClick={() => onChange("flat")}>疲惫</Button>
      </div>
      <p className="mt-5 text-lg leading-8 text-slate-500">{copy}</p>
      <div className="mt-5 rounded-[22px] border border-slate-200 bg-white p-5">
        <div className="text-base font-semibold text-slate-400">主客观偏差</div>
        <div className="mt-2 text-[22px] font-semibold text-slate-800">低偏差</div>
        <p className="mt-3 text-lg leading-8 text-slate-500">系统已开始形成你的个人恢复基准：你在 7 小时以上睡眠时通常自评更高。</p>
      </div>
    </Card>
  );
}
