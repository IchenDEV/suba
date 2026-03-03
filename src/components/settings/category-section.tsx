"use client";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassButton } from "@/components/glass/glass-button";
import type { Category } from "@/lib/types";
import { Plus } from "lucide-react";

interface Props {
  categories: Category[];
}

export function CategorySection({ categories }: Props) {
  return (
    <GlassPanel className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">分类管理</h2>
        <GlassButton variant="ghost" size="sm"><Plus size={14} className="mr-1" /> 添加分类</GlassButton>
      </div>
      <div className="space-y-2">
        {categories.map(cat => (
          <div key={cat.id} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-4 h-4 rounded-full" style={{ background: cat.color }} />
            <span className="text-sm flex-1">{cat.name}</span>
            {!cat.is_system && <GlassButton variant="ghost" size="sm">删除</GlassButton>}
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
