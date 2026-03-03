"use client";

import { useState } from "react";
import { GlassSidebar } from "@/components/glass/glass-sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-mesh">
      <GlassSidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <main className="flex-1 overflow-y-auto p-6">{children}</main>
    </div>
  );
}
