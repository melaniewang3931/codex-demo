import { type DashboardTab, navItems, primaryFocusCard, quickToggleCard } from "@/lib/dashboard-data";
import { Card } from "@/components/ui/card";

type SidebarRailProps = {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
};

export function SidebarRail({ activeTab, onTabChange }: SidebarRailProps) {
  return (
    <aside className="grid gap-4 xl:sticky xl:top-6">
      <Card className="rounded-[26px] bg-gradient-to-b from-brand-50 to-white p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-800 text-xl font-bold text-white">S</div>
          <div>
            <div className="text-2xl font-semibold">Sleep OS</div>
            <div className="text-lg leading-8 text-slate-500">Recovery workspace</div>
          </div>
        </div>
      </Card>
      <nav className="grid gap-3" aria-label="Dashboard sections" role="tablist">
        {navItems.map((item) => (
          <button
            key={item}
            type="button"
            id={`${item.toLowerCase()}-tab`}
            role="tab"
            aria-selected={activeTab === item}
            aria-controls={`panel-${item.toLowerCase()}`}
            onClick={() => onTabChange(item)}
            className={`rounded-3xl border px-6 py-4 text-left text-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 ${
              activeTab === item
                ? "border-brand-200 bg-brand-50 text-brand-700 shadow-[0_10px_30px_rgba(56,189,248,0.12)]"
                : "border-slate-200 bg-white text-slate-500 hover:border-brand-100 hover:bg-slate-50 hover:text-slate-700"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
      <Card className="rounded-[26px] p-6">
        <div className="text-base font-semibold text-slate-400">{primaryFocusCard.title}</div>
        <div className="mt-4 text-[22px] font-semibold leading-8">{primaryFocusCard.headline}</div>
        <p className="mt-3 text-lg leading-8 text-slate-500">{primaryFocusCard.body}</p>
      </Card>
      <Card className="rounded-[26px] p-6">
        <div className="text-base font-semibold text-slate-400">{quickToggleCard.title}</div>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-500">
          {quickToggleCard.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    </aside>
  );
}
