import { useMemo, useState } from "react";
import { AppShell } from "@/components/dashboard/app-shell";
import { SidebarRail } from "@/components/dashboard/sidebar-rail";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { SummaryMetrics } from "@/components/dashboard/summary-metrics";
import { HeroSummaryCard } from "@/components/dashboard/hero-summary-card";
import { SleepTimelineCard } from "@/components/dashboard/sleep-timeline-card";
import { TrendSnapshotCard } from "@/components/dashboard/trend-snapshot-card";
import { ScoreBreakdownCard } from "@/components/dashboard/score-breakdown-card";
import { RoutineCorrelationCard } from "@/components/dashboard/routine-correlation-card";
import { SleepStoryCard } from "@/components/dashboard/sleep-story-card";
import { ExperimentsCard } from "@/components/dashboard/experiments-card";
import { DecisionMatrixCard } from "@/components/dashboard/decision-matrix-card";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { type DashboardTab, checkinCopy } from "@/lib/dashboard-data";

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("Overview");
  const [timelineMode, setTimelineMode] = useState<"today" | "best">("today");
  const [range, setRange] = useState<"7" | "14" | "30">("7");
  const [checkin, setCheckin] = useState<"sharp" | "steady" | "flat">("sharp");
  const currentCheckinCopy = useMemo(() => checkinCopy[checkin], [checkin]);

  return (
    <AppShell>
      <div className="rounded-[36px] border border-slate-200 bg-white/90 p-4 shadow-soft lg:p-6" id="dashboard">
        <div className="rounded-[30px] border border-slate-200 bg-gradient-to-b from-sky-50 to-slate-100 p-4">
          <div className="flex items-center gap-2 px-1 pb-4"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><div className="ml-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-400">suunto.app / sleep-intelligence / dashboard</div></div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-4 lg:p-5">
            <div className="grid gap-5 xl:grid-cols-[180px_minmax(0,1fr)]">
              <SidebarRail activeTab={activeTab} onTabChange={setActiveTab} />
              <div className="grid gap-4">
                <DashboardHeader />
                <SummaryMetrics />
                <div className="grid gap-4 2xl:grid-cols-[minmax(0,1.55fr)_340px]">
                  <div className="grid gap-4">
                    {activeTab === "Overview" && (
                      <section id="panel-overview" role="tabpanel" aria-labelledby="overview-tab" className="grid gap-4">
                        <HeroSummaryCard />
                        <div className="grid gap-4 xl:grid-cols-2">
                          <SleepTimelineCard mode={timelineMode} onModeChange={setTimelineMode} />
                          <TrendSnapshotCard />
                        </div>
                        <ScoreBreakdownCard />
                        <DecisionMatrixCard />
                      </section>
                    )}

                    {activeTab === "Timeline" && (
                      <section id="panel-timeline" role="tabpanel" aria-labelledby="timeline-tab" className="grid gap-4">
                        <HeroSummaryCard />
                        <div className="grid gap-4 xl:grid-cols-2">
                          <SleepTimelineCard mode={timelineMode} onModeChange={setTimelineMode} />
                          <TrendSnapshotCard />
                        </div>
                      </section>
                    )}

                    {activeTab === "Coach" && (
                      <section id="panel-coach" role="tabpanel" aria-labelledby="coach-tab" className="grid gap-4">
                        <DecisionMatrixCard />
                      </section>
                    )}

                    {activeTab === "Insights" && (
                      <section id="panel-insights" role="tabpanel" aria-labelledby="insights-tab" className="grid gap-4">
                        <ScoreBreakdownCard />
                        <div className="grid gap-4 xl:grid-cols-2">
                          <RoutineCorrelationCard range={range} onRangeChange={setRange} />
                          <SleepStoryCard />
                        </div>
                      </section>
                    )}

                    {activeTab === "Experiments" && (
                      <section id="panel-experiments" role="tabpanel" aria-labelledby="experiments-tab" className="grid gap-4">
                        <ExperimentsCard />
                      </section>
                    )}
                  </div>
                  <DashboardSidebar activeTab={activeTab} checkin={checkin} copy={currentCheckinCopy} onCheckinChange={setCheckin} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
