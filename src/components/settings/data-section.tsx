"use client";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassButton } from "@/components/glass/glass-button";
import { Download, Upload, FolderOpen, Trash2 } from "lucide-react";

export function DataSection() {
  return (
    <GlassPanel className="p-5 space-y-4">
      <h2 className="font-semibold text-lg">数据管理</h2>
      <div className="flex items-center justify-between">
        <span className="text-sm">导出数据</span>
        <div className="flex gap-2">
          <GlassButton variant="ghost" size="sm"><Download size={14} className="mr-1" /> CSV</GlassButton>
          <GlassButton variant="ghost" size="sm"><Download size={14} className="mr-1" /> JSON</GlassButton>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm">导入数据</span>
        <GlassButton variant="ghost" size="sm"><Upload size={14} className="mr-1" /> 从文件导入</GlassButton>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm">数据库位置</span>
        <GlassButton variant="ghost" size="sm"><FolderOpen size={14} className="mr-1" /> 打开文件夹</GlassButton>
      </div>
      <div className="pt-4 border-t border-white/10">
        <GlassButton variant="danger" size="sm"><Trash2 size={14} className="mr-1" /> 重置所有数据</GlassButton>
      </div>
    </GlassPanel>
  );
}
