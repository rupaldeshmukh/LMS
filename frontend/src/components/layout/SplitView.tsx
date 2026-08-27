import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronsLeft,
  ChevronsRight,
  Maximize2,
  Minimize2,
  BookOpen,
  Sparkles,
  Laptop
} from 'lucide-react';

interface SplitViewProps {
  leftPane: React.ReactNode;
  rightPane: React.ReactNode;
  leftTitle?: string;
  rightTitle?: string;
  defaultRatio?: number; // 0.5 = 50/50
}

export const SplitView: React.FC<SplitViewProps> = ({
  leftPane,
  rightPane,
  leftTitle = "Learning Area",
  rightTitle = "Behind-the-Scenes & Code Studio",
  defaultRatio = 0.5
}) => {
  const [ratio, setRatio] = useState<number>(defaultRatio);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [fullscreenPane, setFullscreenPane] = useState<'none' | 'left' | 'right'>('none');
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const newRatio = (e.clientX - rect.left) / rect.width;
      // Clamp between 20% and 80%
      if (newRatio >= 0.2 && newRatio <= 0.8) {
        setRatio(newRatio);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const leftWidthPercent = fullscreenPane === 'left' ? 100 : fullscreenPane === 'right' ? 0 : ratio * 100;
  const rightWidthPercent = fullscreenPane === 'right' ? 100 : fullscreenPane === 'left' ? 0 : (1 - ratio) * 100;

  return (
    <div
      ref={containerRef}
      className={`flex-1 flex flex-col md:flex-row overflow-hidden relative bg-slate-950 ${
        isDragging ? 'select-none' : ''
      }`}
      style={{ cursor: isDragging ? 'col-resize' : 'default' }}
    >
      {/* Left Pane (Learning Area) */}
      {fullscreenPane !== 'right' && (
        <div
          style={
            fullscreenPane === 'left'
              ? { width: '100%' }
              : { width: `${leftWidthPercent}%` }
          }
          className={`flex flex-col h-full overflow-hidden border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/60 transition-all ${
            fullscreenPane === 'none' ? 'w-full md:w-auto' : 'w-full'
          }`}
        >
          {/* Left Header Toolbar */}
          <div className="h-10 px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span>{leftTitle}</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setFullscreenPane(fullscreenPane === 'left' ? 'none' : 'left')}
                title={fullscreenPane === 'left' ? "Restore Split View" : "Maximize Learning Area"}
                className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              >
                {fullscreenPane === 'left' ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Left Content Area */}
          <div className="flex-1 overflow-y-auto">
            {leftPane}
          </div>
        </div>
      )}

      {/* Resizable Divider Handle (Visible on desktop when not fullscreen) */}
      {fullscreenPane === 'none' && (
        <div
          onMouseDown={handleMouseDown}
          className="hidden md:flex items-center justify-center w-2 hover:w-2.5 bg-slate-850 hover:bg-indigo-600/50 cursor-col-resize transition-all z-20 group relative border-x border-slate-800 shrink-0"
          title="Drag to resize learning and execution views"
        >
          <div className="h-8 w-1 bg-slate-600 group-hover:bg-indigo-300 rounded-full transition-colors" />
        </div>
      )}

      {/* Right Pane (Behind-the-Scenes & Code Studio) */}
      {fullscreenPane !== 'left' && (
        <div
          style={
            fullscreenPane === 'right'
              ? { width: '100%' }
              : { width: `${rightWidthPercent}%` }
          }
          className={`flex flex-col h-full overflow-hidden bg-slate-950 transition-all ${
            fullscreenPane === 'none' ? 'w-full md:w-auto' : 'w-full'
          }`}
        >
          {/* Right Header Toolbar */}
          <div className="h-10 px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Laptop className="w-4 h-4 text-emerald-400" />
              <span>{rightTitle}</span>
              <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-800/60 text-emerald-400 text-[10px]">
                <Sparkles className="w-3 h-3" /> Real-time Runtime
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setFullscreenPane(fullscreenPane === 'right' ? 'none' : 'right')}
                title={fullscreenPane === 'right' ? "Restore Split View" : "Maximize Code & Behind-the-Scenes View"}
                className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              >
                {fullscreenPane === 'right' ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1 overflow-hidden flex flex-col">
            {rightPane}
          </div>
        </div>
      )}
    </div>
  );
};
