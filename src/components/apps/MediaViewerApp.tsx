import React, { useState } from 'react';
import { Camera, Image as ImageIcon, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { Language, VfsNode } from '../../types/os';

interface MediaViewerAppProps {
  lang: Language;
  vfs: VfsNode[];
  onCaptureScreenshot: () => void;
}

export const MediaViewerApp: React.FC<MediaViewerAppProps> = ({
  lang,
  vfs,
  onCaptureScreenshot,
}) => {
  const isAr = lang === 'ar';
  const images = vfs.filter((n) => !n.inTrash && n.type === 'file' && n.imageSrc);
  const [selectedId, setSelectedId] = useState<string>(images[0]?.id || '');
  const [zoom, setZoom] = useState<number>(100);
  const [rotation, setRotation] = useState<number>(0);
  const [capturedNotice, setCapturedNotice] = useState(false);

  const activeImage = images.find((i) => i.id === selectedId) || images[0];

  const handleScreenshot = () => {
    onCaptureScreenshot();
    setCapturedNotice(true);
    setTimeout(() => setCapturedNotice(false), 1800);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setZoom((z) => Math.max(50, z - 25))}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-mono tabular-nums px-1">{zoom}%</span>
          <button
            onClick={() => setZoom((z) => Math.min(200, z + 25))}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setRotation((r) => (r + 90) % 360)}
            className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800"
            title="Rotate 90°"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {capturedNotice && (
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              {isAr ? 'تم حفظ لقطة الشاشة في Pictures' : 'Screenshot saved to /Pictures'}
            </span>
          )}
          <button
            onClick={handleScreenshot}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{isAr ? 'التقاط صورة للشاشة' : 'Capture Screenshot'}</span>
          </button>
        </div>
      </div>

      {/* Split Gallery + Canvas */}
      <div className="flex flex-1 min-h-0">
        <aside className="w-48 shrink-0 border-r border-slate-200 dark:border-slate-800 p-2 space-y-1 overflow-y-auto bg-slate-50/60 dark:bg-slate-950/60">
          <div className="px-2 py-1 text-[11px] font-semibold text-slate-500">
            /home/live/Pictures
          </div>
          {images.map((img) => (
            <button
              key={img.id}
              onClick={() => {
                setSelectedId(img.id);
                setZoom(100);
                setRotation(0);
              }}
              className={`w-full flex items-center gap-2 px-2.5 py-2 text-xs rounded-md text-left transition-colors ${
                activeImage?.id === img.id
                  ? 'bg-emerald-600 text-white font-medium'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{img.name}</span>
            </button>
          ))}
        </aside>

        <div className="flex-1 flex items-center justify-center p-6 overflow-auto bg-slate-100 dark:bg-slate-950">
          {activeImage?.imageSrc ? (
            <img
              src={activeImage.imageSrc}
              alt={activeImage.name}
              referrerPolicy="no-referrer"
              style={{
                transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                transition: 'transform 180ms ease-out',
              }}
              className="max-w-full max-h-full rounded-lg shadow-lg object-contain"
            />
          ) : (
            <div className="text-xs text-slate-500">No image selected</div>
          )}
        </div>
      </div>
    </div>
  );
};
