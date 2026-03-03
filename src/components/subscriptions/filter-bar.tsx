"use client";
import { GlassInput } from "@/components/glass/glass-input";
import { GlassButton } from "@/components/glass/glass-button";
import { LayoutGrid, List, Plus } from "lucide-react";

interface FilterBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  view: "card" | "list";
  onViewChange: (v: "card" | "list") => void;
  onAdd: () => void;
}

export function FilterBar({ search, onSearchChange, view, onViewChange, onAdd }: FilterBarProps) {
  return (
    <div className="flex items-center gap-3">
      <GlassInput placeholder="搜索订阅..." value={search} onChange={e => onSearchChange(e.target.value)} className="flex-1" />
      <div className="flex gap-1">
        <GlassButton variant={view === "card" ? "accent" : "ghost"} size="sm" onClick={() => onViewChange("card")}><LayoutGrid size={16} /></GlassButton>
        <GlassButton variant={view === "list" ? "accent" : "ghost"} size="sm" onClick={() => onViewChange("list")}><List size={16} /></GlassButton>
      </div>
      <GlassButton variant="accent" onClick={onAdd}><Plus size={16} className="mr-1" /> 新增</GlassButton>
    </div>
  );
}
