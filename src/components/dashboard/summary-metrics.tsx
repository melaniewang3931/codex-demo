import { summaryMetrics } from "@/lib/dashboard-data";
import { Card } from "@/components/ui/card";

export function SummaryMetrics() {
  return (
    <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
      {summaryMetrics.map((metric) => (
        <Card
          key={metric.label}
          className={`rounded-[28px] p-6 ${metric.accent ? "bg-gradient-to-b from-brand-50 to-white" : "bg-gradient-to-b from-white to-slate-50"}`}
        >
          <div className="text-lg font-semibold text-slate-400">{metric.label}</div>
          <div className="mt-3 text-[56px] font-semibold leading-none text-slate-800">{metric.value}</div>
          <p className="mt-3 text-xl leading-8 text-slate-500">{metric.note}</p>
        </Card>
      ))}
    </section>
  );
}
