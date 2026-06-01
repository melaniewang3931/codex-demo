import { heroMetrics, heroTags } from "@/lib/dashboard-data";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function HeroSummaryCard() {
  return (
    <Card className="rounded-[32px] border-brand-100 bg-gradient-to-b from-brand-50 to-white p-7">
      <div className="grid gap-4 xl:grid-cols-[minmax(420px,1fr)_280px]">
        <div className="min-w-0">
          <CardHeader className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Hero summary</div>
              <CardTitle className="mt-3 text-[46px]">昨夜恢复值得把今天练好一点</CardTitle>
            </div>
            <div className="text-[86px] font-semibold leading-none text-blue-700">88</div>
          </CardHeader>
          <CardDescription className="mt-5 max-w-3xl text-2xl leading-10">
            你的总睡眠时长足够，夜间平均 HRV 高于近 7 日均值 12%，但深睡比例仍低于个人最佳夜晚。今天适合完成关键训练，但建议在午后补 10 分钟呼吸恢复。
          </CardDescription>
          <div className="mt-5 flex flex-wrap gap-3">
            {heroTags.map((tag) => (
              <div key={tag} className="rounded-full border border-lime-200 bg-lime-50 px-4 py-2 text-sm font-semibold text-lime-800">
                {tag}
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-3">
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="rounded-[24px] border border-slate-200 bg-white/90 p-5">
              <div className="text-base font-semibold text-slate-400">{metric.label}</div>
              <div className="mt-2 text-[22px] font-semibold text-slate-800">{metric.value}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
