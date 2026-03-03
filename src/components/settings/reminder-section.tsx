"use client";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassToggle } from "@/components/glass/glass-toggle";
import { GlassInput } from "@/components/glass/glass-input";

interface Props {
  defaultDays: number;
  onDefaultDaysChange: (v: number) => void;
}

export function ReminderSection({ defaultDays, onDefaultDaysChange }: Props) {
  return (
    <GlassPanel className="p-5 space-y-4">
      <h2 className="font-semibold text-lg">提醒设置</h2>
      <div className="flex items-center justify-between">
        <span className="text-sm">默认提醒</span>
        <div className="flex items-center gap-2">
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>到期前</span>
          <GlassInput type="number" value={defaultDays} onChange={e => onDefaultDaysChange(Number(e.target.value))} className="w-16 text-center" />
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>天</span>
        </div>
      </div>
      <div className="flex items-center justify-between"><span className="text-sm">续费当天提醒</span><GlassToggle checked={true} onChange={() => {}} /></div>
      <div className="flex items-center justify-between"><span className="text-sm">试用到期提醒</span><GlassToggle checked={true} onChange={() => {}} /></div>
      <div className="flex items-center justify-between"><span className="text-sm">价格变动提醒</span><GlassToggle checked={false} onChange={() => {}} /></div>
    </GlassPanel>
  );
}
