import { ReactNode } from "react";

type AppShellProps = { children: ReactNode };

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-page-glow px-4 py-8 text-slate-800 md:px-6">
      <div className="mx-auto max-w-[1560px]">{children}</div>
    </div>
  );
}
