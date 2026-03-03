"use client";

import { GlassButton } from "@/components/glass/glass-button";
import { Plus, Download, Upload } from "lucide-react";

interface QuickActionsProps {
  onAddSubscription?: () => void;
}

export function QuickActions({ onAddSubscription }: QuickActionsProps) {
  return (
    <div className="flex gap-3">
      <GlassButton variant="accent" onClick={onAddSubscription}>
        <Plus size={16} className="mr-2" /> 新增订阅
      </GlassButton>
      <GlassButton variant="ghost">
        <Download size={16} className="mr-2" /> 导出
      </GlassButton>
      <GlassButton variant="ghost">
        <Upload size={16} className="mr-2" /> 导入
      </GlassButton>
    </div>
  );
}
