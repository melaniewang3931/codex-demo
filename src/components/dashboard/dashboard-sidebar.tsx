import { MorningActionCard } from "@/components/dashboard/morning-action-card";
import { WindDownCard } from "@/components/dashboard/wind-down-card";
import { MorningCheckinCard } from "@/components/dashboard/morning-checkin-card";
import { PrincipleCard } from "@/components/dashboard/principle-card";
import { type DashboardTab } from "@/lib/dashboard-data";

type SidebarProps = {
  activeTab: DashboardTab;
  checkin: "sharp" | "steady" | "flat";
  copy: string;
  onCheckinChange: (value: "sharp" | "steady" | "flat") => void;
};

export function DashboardSidebar({ activeTab, checkin, copy, onCheckinChange }: SidebarProps) {
  return (
    <aside className="grid gap-4 xl:sticky xl:top-6">
      {(activeTab === "Overview" || activeTab === "Coach") && <MorningActionCard />}
      {(activeTab === "Overview" || activeTab === "Coach") && <WindDownCard />}
      {(activeTab === "Overview" || activeTab === "Coach") && (
        <MorningCheckinCard state={checkin} copy={copy} onChange={onCheckinChange} />
      )}
      {(activeTab === "Overview" || activeTab === "Coach") && <PrincipleCard />}

      {activeTab === "Timeline" && <PrincipleCard />}
      {activeTab === "Insights" && <MorningCheckinCard state={checkin} copy={copy} onChange={onCheckinChange} />}
      {activeTab === "Experiments" && <WindDownCard />}
    </aside>
  );
}
