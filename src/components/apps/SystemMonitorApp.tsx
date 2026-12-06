import React, { useEffect, useState } from 'react';
import { Activity, XCircle } from 'lucide-react';
import { Language, SystemProcess } from '../../types/os';

interface SystemMonitorAppProps {
  lang: Language;
  processes: SystemProcess[];
  lightweightMode: boolean;
  onKillProcess: (pid: number) => void;
}

export const SystemMonitorApp: React.FC<SystemMonitorAppProps> = ({
  lang,
  processes,
  lightweightMode,
  onKillProcess,
}) => {
  const [cpuTotal, setCpuTotal] = useState(6.2);

  useEffect(() => {
    const timer = setInterval(() => {
      setCpuTotal(Number((4.1 + Math.random() * 4.2).toFixed(1)));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const totalRamMb = lightweightMode ? 4096 : 8192;
  const usedRamMb = processes.reduce((acc, p) => acc + p.memoryMb, 240);
  const ramPct = Math.min(95, Math.round((usedRamMb / totalRamMb) * 100));

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-5 space-y-5 overflow-y-auto">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-600" />
          <h2 className="text-sm font-semibold">
            {lang === 'ar' ? 'مراقب النظام ومدير المهام' : 'UniSysDz Task Manager & Monitor'}
          </h2>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {lightweightMode ? '4GB RAM Lightweight Profile' : '8GB+ Hybrid Profile'}
        </span>
      </div>

      {/* Resource Bars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">CPU (x86_64)</span>
            <span className="font-mono tabular-nums font-semibold">{cpuTotal}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-amber-600 transition-all duration-300"
              style={{ width: `${Math.min(100, cpuTotal * 4)}%` }}
            />
          </div>
        </div>

        <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Memory (RAM + zram)</span>
            <span className="font-mono tabular-nums font-semibold">
              {usedRamMb} / {totalRamMb} MB ({ramPct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-sky-600 transition-all duration-300" style={{ width: `${ramPct}%` }} />
          </div>
        </div>

        <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Rust Services</span>
            <span className="font-mono tabular-nums font-semibold">
              {processes.filter((p) => p.language === 'Rust').length} active
            </span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Zero-copy D-Bus IPC · Memory-safe daemons
          </div>
        </div>
      </div>

      {/* Process Table */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500">
            <tr>
              <th className="py-2 px-3 font-medium">PID</th>
              <th className="py-2 px-3 font-medium">{lang === 'ar' ? 'العملية' : 'Process'}</th>
              <th className="py-2 px-3 font-medium">{lang === 'ar' ? 'التنفيذ' : 'Runtime'}</th>
              <th className="py-2 px-3 font-medium text-right">CPU</th>
              <th className="py-2 px-3 font-medium text-right">RAM</th>
              <th className="py-2 px-3 font-medium text-right">{lang === 'ar' ? 'تحكم' : 'Action'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {processes.map((proc) => (
              <tr key={proc.pid} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="py-2 px-3 font-mono tabular-nums text-slate-500">{proc.pid}</td>
                <td className="py-2 px-3 font-medium">{proc.name}</td>
                <td className="py-2 px-3 text-slate-500 dark:text-slate-400">{proc.language}</td>
                <td className="py-2 px-3 text-right font-mono tabular-nums">{proc.cpuPercent.toFixed(1)}%</td>
                <td className="py-2 px-3 text-right font-mono tabular-nums">{proc.memoryMb} MB</td>
                <td className="py-2 px-3 text-right">
                  {proc.essential ? (
                    <span className="text-[11px] text-slate-400">System</span>
                  ) : (
                    <button
                      onClick={() => onKillProcess(proc.pid)}
                      className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 hover:underline"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'إنهاء' : 'End'}</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
