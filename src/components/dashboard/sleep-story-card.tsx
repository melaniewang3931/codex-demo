import { storyBullets } from "@/lib/dashboard-data";
import { Card } from "@/components/ui/card";

export function SleepStoryCard() {
  return (
    <Card className="grid gap-4 rounded-[30px] p-6 xl:grid-cols-[minmax(0,1.2fr)_0.8fr]">
      <div>
        <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Sleep story</div>
        <h3 className="mt-2 text-[34px] font-semibold">你的睡眠故事</h3>
        <p className="mt-4 text-lg leading-8 text-slate-500">这周你恢复最好的一晚出现在间歇训练后的第二天。真正拉高恢复质量的不是多睡 20 分钟，而是你把晚间训练结束时间提前到了 19:30，并且减少了睡前屏幕暴露。</p>
        <ul className="mt-4 space-y-2 pl-5 text-lg leading-8 text-slate-500">
          {storyBullets.map((item) => <li key={item} className="list-disc">{item}</li>)}
        </ul>
      </div>
      <div className="flex h-full flex-col justify-between rounded-[22px] border border-slate-200 bg-slate-50 p-5">
        <div className="text-base font-semibold text-slate-400">Share-safe summary</div>
        <div className="text-[22px] font-semibold text-slate-800">本周睡眠更稳，恢复更快</div>
        <p className="text-lg leading-8 text-slate-500">适合导出成卡片，保留故事感，但去掉敏感原始指标。</p>
      </div>
    </Card>
  );
}
