import React, { useState } from 'react';
import { GcSimulationDto, HeapObjectDto } from '../../types';
import {
  Trash2,
  RefreshCw,
  Sparkles,
  Info,
  Layers,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface GarbageCollectorVisualizerProps {
  gcState: GcSimulationDto;
  heapObjects: HeapObjectDto[];
  viewMode: 'simple' | 'advanced';
}

export const GarbageCollectorVisualizer: React.FC<GarbageCollectorVisualizerProps> = ({
  gcState,
  heapObjects,
  viewMode
}) => {
  const [localObjects, setLocalObjects] = useState<HeapObjectDto[]>(() => [...heapObjects]);
  const [isSweeping, setIsSweeping] = useState(false);
  const [sweepMessage, setSweepMessage] = useState<string | null>(null);
  const isSimple = viewMode === 'simple';

  const gen0Objects = localObjects.filter(o => o.generation === 0);
  const gen1Objects = localObjects.filter(o => o.generation === 1);
  const gen2Objects = localObjects.filter(o => o.generation === 2);

  const triggerGcSweep = () => {
    setIsSweeping(true);
    setSweepMessage("1. Marking Phase: Scanning GC roots on Stack & Registers...");

    setTimeout(() => {
      setSweepMessage("2. Sweeping Phase: Reclaiming unreachable garbage objects...");

      setTimeout(() => {
        // Promote surviving Gen 0 to Gen 1, Gen 1 to Gen 2
        setLocalObjects(prev =>
          prev.map(o => ({
            ...o,
            generation: Math.min(2, o.generation + 1)
          }))
        );

        setIsSweeping(false);
        setSweepMessage("3. Compact Phase Complete! Surviving objects promoted to next Generation.");

        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 }
          });
        } catch {
          // Fallback
        }
      }, 1000);
    }, 1000);
  };

  const handleReset = () => {
    setLocalObjects([...heapObjects]);
    setSweepMessage(null);
  };

  return (
    <div className="p-4 sm:p-5 space-y-6 text-slate-200 overflow-y-auto">
      {/* Intro Banner */}
      <div className={`p-4 rounded-2xl border space-y-2 ${
        isSimple
          ? 'bg-amber-950/30 border-amber-500/30 text-amber-100'
          : 'bg-indigo-950/30 border-indigo-500/30 text-indigo-100'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <Trash2 className="w-4 h-4 text-emerald-400" />
            <span>{isSimple ? "The Automated Cleaning Robot (Garbage Collector)" : ".NET Generational Garbage Collector (GC)"}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-2.5 py-1 rounded-lg transition-colors"
            >
              Reset
            </button>
            <button
              onClick={triggerGcSweep}
              disabled={isSweeping}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold px-3 py-1 rounded-lg shadow-md shadow-emerald-600/30 transition-all hover:scale-105"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSweeping ? 'animate-spin' : ''}`} />
              <span>{isSweeping ? "Sweeping GC..." : "Simulate GC Sweep"}</span>
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {isSimple
            ? "The GC is like a smart robot helper: Gen 0 is your small desk bin (swept in a flash). Items that survive cleanups graduate to the hallway bin (Gen 1) and finally the big warehouse dumpster (Gen 2)!"
            : "The CLR GC employs Generational Hypothesis: newly created objects die quickly. Gen 0 collections are ultra-fast ephemeral sweeps. Survivors are promoted to Gen 1 and Gen 2."}
        </p>

        {sweepMessage && (
          <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl p-2.5 text-xs text-emerald-300 font-medium animate-fadeIn flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{sweepMessage}</span>
          </div>
        )}
      </div>

      {/* 3 Generations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Generation 0 */}
        <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 space-y-3 shadow-md flex flex-col">
          <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-emerald-400">GENERATION 0</h4>
              <p className="text-[10px] text-slate-400">Short-lived / Ephemeral</p>
            </div>
            <span className="text-xs font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800/40">
              {gen0Objects.length} Object(s)
            </span>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto max-h-56">
            {gen0Objects.length === 0 ? (
              <div className="p-4 text-center text-slate-500 text-xs italic">
                No active Gen 0 objects (promoted or swept).
              </div>
            ) : (
              gen0Objects.map((obj, i) => (
                <div key={i} className="bg-slate-950 p-2.5 rounded-xl border border-emerald-500/30 text-xs space-y-1">
                  <div className="flex items-center justify-between font-mono font-bold text-white">
                    <span>{obj.typeName}</span>
                    <span className="text-amber-300 text-[11px]">{obj.address}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isSimple ? "Freshly created parcel" : `${obj.sizeBytes}B • Ephemeral Allocation`}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2 rounded-lg border border-slate-800">
            <strong>Sweep Frequency:</strong> Very High (~Milliseconds)
          </div>
        </div>

        {/* Generation 1 */}
        <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-4 space-y-3 shadow-md flex flex-col">
          <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-amber-400">GENERATION 1</h4>
              <p className="text-[10px] text-slate-400">Buffer / Medium Lifetime</p>
            </div>
            <span className="text-xs font-mono bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-800/40">
              {gen1Objects.length} Object(s)
            </span>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto max-h-56">
            {gen1Objects.length === 0 ? (
              <div className="p-4 text-center text-slate-500 text-xs italic">
                No active Gen 1 objects.
              </div>
            ) : (
              gen1Objects.map((obj, i) => (
                <div key={i} className="bg-slate-950 p-2.5 rounded-xl border border-amber-500/30 text-xs space-y-1">
                  <div className="flex items-center justify-between font-mono font-bold text-white">
                    <span>{obj.typeName}</span>
                    <span className="text-amber-300 text-[11px]">{obj.address}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isSimple ? "Survived 1st cleanup" : `${obj.sizeBytes}B • Promoted from Gen 0`}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2 rounded-lg border border-slate-800">
            <strong>Sweep Frequency:</strong> Medium (Serves as buffer)
          </div>
        </div>

        {/* Generation 2 */}
        <div className="bg-slate-900 border border-purple-500/40 rounded-2xl p-4 space-y-3 shadow-md flex flex-col">
          <div className="border-b border-slate-800 pb-2 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-purple-400">GENERATION 2</h4>
              <p className="text-[10px] text-slate-400">Long-lived (App Scope / LOH)</p>
            </div>
            <span className="text-xs font-mono bg-purple-950 text-purple-300 px-2 py-0.5 rounded border border-purple-800/40">
              {gen2Objects.length} Object(s)
            </span>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto max-h-56">
            {gen2Objects.length === 0 ? (
              <div className="p-4 text-center text-slate-500 text-xs italic">
                No active Gen 2 objects.
              </div>
            ) : (
              gen2Objects.map((obj, i) => (
                <div key={i} className="bg-slate-950 p-2.5 rounded-xl border border-purple-500/30 text-xs space-y-1">
                  <div className="flex items-center justify-between font-mono font-bold text-white">
                    <span>{obj.typeName}</span>
                    <span className="text-amber-300 text-[11px]">{obj.address}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isSimple ? "Permanent storage item" : `${obj.sizeBytes}B • Long-lived Survivor`}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2 rounded-lg border border-slate-800">
            <strong>Sweep Frequency:</strong> Low (Full GC / Heavy)
          </div>
        </div>
      </div>
    </div>
  );
};
