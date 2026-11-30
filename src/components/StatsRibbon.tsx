import React from 'react';
import { Sparkles, CheckCircle2, Smartphone, Moon, Sun, ShieldCheck } from 'lucide-react';
import { CATEGORIES, VARIANT_MODIFIERS } from '../data/registry';

export const StatsRibbon: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="NvAULT Registry Metrics"
      className="grid grid-cols-2 sm:grid-cols-4 gap-3"
    >
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <div className="text-sm font-bold text-white font-mono">1,500</div>
          <div className="text-[11px] text-zinc-400">Total Components</div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <div>
          <div className="text-sm font-bold text-white font-mono">
            {CATEGORIES.length} × {VARIANT_MODIFIERS.length}
          </div>
          <div className="text-[11px] text-zinc-400">Categories & Presets</div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <Sun className="w-4 h-4" />
        </div>
        <div>
          <div className="text-sm font-bold text-white font-mono">3 Modes</div>
          <div className="text-[11px] text-zinc-400">Dark • Light • Contrast</div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2.5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
          <Smartphone className="w-4 h-4" />
        </div>
        <div>
          <div className="text-sm font-bold text-white font-mono">375px → 4K</div>
          <div className="text-[11px] text-zinc-400">Container Responsive</div>
        </div>
      </div>
    </div>
  );
};
