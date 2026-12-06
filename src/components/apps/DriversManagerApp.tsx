import React, { useState } from 'react';
import { CheckCircle2, Cpu, RefreshCw } from 'lucide-react';
import { HardwareDriver, Language } from '../../types/os';

interface DriversManagerAppProps {
  lang: Language;
  drivers: HardwareDriver[];
  onToggleDriver: (driverId: string) => void;
}

const CATEGORIES: ('All' | HardwareDriver['category'])[] = [
  'All',
  'Graphics',
  'Network',
  'Audio',
  'Storage & USB',
  'Peripherals',
];

export const DriversManagerApp: React.FC<DriversManagerAppProps> = ({
  lang,
  drivers,
  onToggleDriver,
}) => {
  const isAr = lang === 'ar';
  const [category, setCategory] = useState<'All' | HardwareDriver['category']>('All');
  const [scanning, setScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);

  const filtered = drivers.filter(
    (d) => category === 'All' || d.category === category
  );

  const handleScan = () => {
    setScanning(true);
    setScanMessage(null);
    setTimeout(() => {
      setScanning(false);
      setScanMessage(
        isAr
          ? `تم فحص العتاد عبر udev وlspci: تم التحقق من ${drivers.length} حزم تعريفات.`
          : `udev / lspci hardware scan complete: ${drivers.length} device driver profiles verified.`
      );
    }, 500);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <Cpu className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div>
            <h2 className="text-sm font-semibold">
              {isAr ? 'مدير تعريفات العتاد والأجهزة' : 'Hardware & Driver Manager'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Linux 6.12 LTS Kernel Modules · Non-Free Firmware · Mesa Vulkan · CUPS
            </p>
          </div>
        </div>

        <button
          onClick={handleScan}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700 whitespace-nowrap"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
          <span>{isAr ? 'فحص العتاد' : 'Scan Hardware'}</span>
        </button>
      </div>

      {scanMessage && (
        <div className="px-4 py-2 text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-b border-slate-200 dark:border-slate-800">
          {scanMessage}
        </div>
      )}

      {/* Category Filter */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 overflow-x-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              category === cat
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Drivers Table */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800">
        {filtered.map((drv) => (
          <div
            key={drv.id}
            className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/40"
          >
            <div className="space-y-1 max-w-xl">
              <div className="text-sm font-semibold">{drv.deviceName}</div>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {drv.category} · module: {drv.kernelModule} · pkg: {drv.firmwarePackage}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isAr ? drv.notesAr : drv.notesEn}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span
                className={`inline-flex items-center gap-1 text-xs font-medium ${
                  drv.status === 'Active'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{drv.status}</span>
              </span>

              {drv.driverMode === 'Proprietary Option' && (
                <button
                  onClick={() => onToggleDriver(drv.id)}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 hover:border-emerald-600"
                >
                  {drv.status === 'Active'
                    ? isAr
                      ? 'العودة إلى Nouveau'
                      : 'Switch to Open'
                    : isAr
                    ? 'تفعيل التعريف'
                    : 'Activate Driver'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
