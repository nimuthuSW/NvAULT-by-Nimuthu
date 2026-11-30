import React, { useState } from 'react';
import {
  Check, Copy, Search, Sparkles, ArrowRight, ShieldCheck, Bell, Lock,
  UploadCloud, Sliders, Star, ShoppingCart, Send, Terminal, MoreHorizontal,
  ChevronRight, Play, Eye, EyeOff, RefreshCw, Zap, TrendingUp, AlertCircle,
  Layers, CheckCircle2, Globe, Cpu, KeyRound, CreditCard, Calendar
} from 'lucide-react';
import { PlaygroundSettings, VaultComponent } from '../data/registry';
import { resolveThemeClasses } from '../utils/themeEngine';
import { Batch001Renderer } from '../batches/Batch001_Inputs';
import { FolderOpen, Image as ImageIcon, Upload, Trash2 } from 'lucide-react';

interface LivePreviewProps {
  component: VaultComponent;
  settings: PlaygroundSettings;
}

export const LiveComponentRenderer: React.FC<LivePreviewProps> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const [toggled, setToggled] = useState(false);
  const [count, setCount] = useState(42);
  const [inputVal, setInputVal] = useState('');
  const [selectedTab, setSelectedTab] = useState(0);
  const [sliderVal, setSliderVal] = useState(68);

  const isMobile = settings.viewport === 'mobile';
  const idx = component.archetypeIndex % 5;

  // Render category-authentic interactive UI
  const renderByCategory = () => {
    if (component.batchNumber === 1) {
      return <Batch001Renderer component={component} settings={settings} />;
    }
    if (component.archetype.includes('Media Gallery')) {
      return (
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <ImageIcon className="w-3.5 h-3.5 text-[#1b74ff]" />
              {component.archetype}
            </span>
            <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#1b74ff]/15 text-[#1b74ff]">
              1200 × 800 px
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div
              onClick={() => setSelectedTab(0)}
              className={`aspect-[3/2] rounded-lg border ${tc.surfaceSubtle} flex flex-col items-center justify-center gap-1 cursor-pointer`}
            >
              <FolderOpen className="w-5 h-5 text-[#1b74ff]" />
              <span className="text-[10px] font-medium">Folders (4)</span>
            </div>
            {[
              { id: 1, label: 'hero-1200x800.jpg', fit: true },
              { id: 2, label: 'banner-1920.jpg', fit: false }
            ].map((img, i) => (
              <div
                key={img.id}
                onClick={() => setSelectedTab(i + 1)}
                className={`relative aspect-[3/2] rounded-lg border overflow-hidden cursor-pointer flex flex-col justify-end p-1.5 ${
                  selectedTab === i + 1 ? 'border-[#1b74ff] ring-2 ring-[#1b74ff]/30' : tc.surfaceSubtle
                } ${!img.fit ? 'opacity-50' : ''}`}
              >
                <span
                  className={`absolute top-1 left-1 px-1 py-0.2 rounded text-[9px] font-mono ${
                    img.fit ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-600 text-white'
                  }`}
                >
                  {img.fit ? '1200×800' : '1920×600'}
                </span>
                <span className="text-[10px] truncate font-mono">{img.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1 text-[11px]">
            <span className={tc.textMuted}>4 folders · 18 files</span>
            <button
              type="button"
              onClick={() => setToggled(!toggled)}
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#1b74ff] text-white cursor-pointer"
            >
              {toggled ? 'Inserted ✓' : 'Insert Media'}
            </button>
          </div>
        </div>
      );
    }
    switch (component.category) {
      case 'inputs': {
        if (idx === 0) {
          return (
            <div className={`w-full space-y-3`}>
              <label className={`block text-xs font-medium ${tc.textSecondary}`}>
                {component.archetype}
              </label>
              <div className="relative flex items-center">
                <Search className={`w-4 h-4 absolute left-3 ${tc.textMuted}`} />
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={`Type to test ${component.variant.label.toLowerCase()}...`}
                  className={`w-full pl-9 pr-16 py-2 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none focus:ring-2 ${tc.accentRing}`}
                />
                <span className={`absolute right-2.5 px-1.5 py-0.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.textMuted} rounded`}>
                  ⌘K
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className={tc.textMuted}>Variant: {component.variant.badge}</span>
                <span className={tc.accentText}>{inputVal.length}/64 chars</span>
              </div>
            </div>
          );
        }
        if (idx === 1) {
          return (
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium ${tc.textPrimary}`}>6-Digit Security Code</span>
                <span className={`text-[11px] ${tc.accentText}`}>00:45s</span>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {['4', '8', '2', '9', '•', ''].map((d, i) => (
                  <div
                    key={i}
                    className={`h-9 flex items-center justify-center font-mono text-sm font-semibold border ${
                      i === 4 ? `${tc.accentBorder} ring-2 ${tc.accentRing}` : tc.inputBg
                    } ${tc.buttonRadius}`}
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (idx === 2) {
          return (
            <div className="w-full space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className={tc.textSecondary}>{component.archetype}</span>
                <span className={`font-mono font-semibold ${tc.accentText}`}>{sliderVal}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderVal}
                onChange={(e) => setSliderVal(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono opacity-60">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          );
        }
        if (idx === 3) {
          return (
            <div
              onClick={() => setToggled(!toggled)}
              className={`w-full border-2 border-dashed ${tc.surfaceSubtle} ${tc.radiusClass} p-4 text-center cursor-pointer transition hover:opacity-90`}
            >
              <UploadCloud className={`w-6 h-6 mx-auto mb-1.5 ${tc.accentText}`} />
              <p className={`text-xs font-medium ${tc.textPrimary}`}>
                {toggled ? 'nvault-schema.json staged (14 KB)' : 'Drop React files or click to browse'}
              </p>
              <p className={`text-[11px] ${tc.textMuted}`}>SVG, PNG, JSON up to 25MB</p>
            </div>
          );
        }
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${tc.textPrimary}`}>{component.archetype}</span>
              <button
                type="button"
                onClick={() => setToggled(!toggled)}
                className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                  toggled ? tc.accentBg : 'bg-zinc-600/50'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                    toggled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['React 19', 'Tailwind v4', 'A11y'].map((chip) => (
                <span
                  key={chip}
                  className={`px-2 py-0.5 text-[11px] font-medium border ${tc.accentSoft} ${tc.buttonRadius}`}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        );
      }

      case 'buttons': {
        return (
          <div className="w-full flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => {
                setToggled(!toggled);
                setCount((c) => c + 1);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} shadow-sm transition-all active:scale-95 cursor-pointer`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{toggled ? 'Executed' : component.archetype}</span>
              <span className="px-1.5 py-0.2 bg-black/25 rounded text-[10px] font-mono">{count}</span>
            </button>

            <div className="inline-flex items-center">
              <button
                type="button"
                onClick={() => setToggled(!toggled)}
                className={`px-3 py-2 text-xs font-medium border ${tc.surfaceSubtle} ${tc.textPrimary} ${tc.buttonRadius} hover:opacity-80 cursor-pointer flex items-center gap-1.5`}
              >
                {toggled ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{toggled ? 'Copied' : 'Trigger'}</span>
              </button>
            </div>
          </div>
        );
      }

      case 'navigation': {
        const tabs = isMobile ? ['Home', 'Vault', 'Config'] : ['Overview', 'Components', 'Tokens', 'Deploy'];
        return (
          <div className="w-full space-y-2.5">
            <div className={`flex items-center justify-between p-1.5 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <div className="flex items-center gap-1 overflow-x-auto">
                {tabs.map((t, i) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTab(i)}
                    className={`px-2.5 py-1 text-xs font-medium transition cursor-pointer ${tc.buttonRadius} ${
                      selectedTab === i
                        ? `${tc.accentBg} text-white shadow-xs`
                        : `${tc.textSecondary} hover:opacity-80`
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <span className={`hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 ${tc.accentSoft} border ${tc.buttonRadius}`}>
                v4.2
              </span>
            </div>
            <div className={`flex items-center gap-1.5 text-[11px] ${tc.textMuted}`}>
              <span>NvAULT</span>
              <ChevronRight className="w-3 h-3" />
              <span>{component.categoryName}</span>
              <ChevronRight className="w-3 h-3" />
              <span className={tc.textPrimary}>{tabs[selectedTab]}</span>
            </div>
          </div>
        );
      }

      case 'cards': {
        return (
          <div className="w-full space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 flex items-center justify-center ${tc.accentBg} text-white ${tc.buttonRadius} font-bold text-xs shrink-0`}>
                  NV
                </div>
                <div>
                  <h4 className={`text-xs font-semibold ${tc.textPrimary}`}>{component.archetype}</h4>
                  <p className={`text-[11px] ${tc.textMuted}`}>{component.variant.label} Edition</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-medium border ${tc.accentSoft} ${tc.buttonRadius}`}>
                {component.variant.badge}
              </span>
            </div>
            <p className={`text-xs leading-relaxed ${tc.textSecondary}`}>
              Adaptive layout card responds seamlessly to mobile (375px), tablet, and desktop containers.
            </p>
            <div className="flex items-center justify-between pt-1 border-t border-zinc-500/15 text-[11px]">
              <span className={tc.textMuted}>Updated 2m ago</span>
              <button
                type="button"
                onClick={() => setToggled(!toggled)}
                className={`font-medium inline-flex items-center gap-1 ${tc.accentText} cursor-pointer`}
              >
                <span>{toggled ? 'Bookmarked ★' : 'Inspect'}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        );
      }

      case 'data-display': {
        const rows = [
          { id: 'NV-01', metric: 'Bundle Size', val: '1.8 kB', status: 'Optimal' },
          { id: 'NV-02', metric: 'A11y Score', val: '100%', status: 'Verified' }
        ];
        return (
          <div className="w-full overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-semibold ${tc.textPrimary}`}>{component.archetype}</span>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>2 of 1,500 rows</span>
            </div>
            <div className={`border ${tc.surfaceSubtle} ${tc.buttonRadius} divide-y divide-zinc-500/15 text-xs`}>
              {rows.map((r) => (
                <div key={r.id} className="flex items-center justify-between px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[10px] ${tc.textMuted}`}>{r.id}</span>
                    <span className={`font-medium ${tc.textPrimary}`}>{r.metric}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px]">{r.val}</span>
                    <span className={`px-1.5 py-0.5 text-[10px] border ${tc.accentSoft} rounded`}>
                      {r.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'charts': {
        const bars = [42, 68, 55, 89, 74, 96, 82];
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-baseline justify-between">
              <div>
                <span className={`text-[11px] ${tc.textMuted}`}>{component.archetype}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-lg font-bold tracking-tight ${tc.textPrimary}`}>98.4%</span>
                  <span className="text-[11px] font-medium text-emerald-400 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-0.5" /> +14.2%
                  </span>
                </div>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 border ${tc.accentSoft} ${tc.buttonRadius}`}>
                LIVE
              </span>
            </div>
            <div className="h-14 flex items-end gap-1.5 pt-2">
              {bars.map((h, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedTab(i)}
                  style={{ height: `${h}%` }}
                  className={`flex-1 ${tc.buttonRadius} transition-all cursor-pointer ${
                    i === selectedTab || i === bars.length - 2 ? tc.accentBg : 'bg-zinc-500/25 hover:bg-zinc-500/40'
                  }`}
                />
              ))}
            </div>
          </div>
        );
      }

      case 'overlays': {
        return (
          <div className="w-full space-y-2.5">
            <div className={`flex items-start justify-between gap-3 p-3 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <div className="flex items-start gap-2.5">
                <Bell className={`w-4 h-4 mt-0.5 shrink-0 ${tc.accentText}`} />
                <div>
                  <h5 className={`text-xs font-semibold ${tc.textPrimary}`}>{component.archetype}</h5>
                  <p className={`text-[11px] ${tc.textSecondary}`}>
                    Instant theme & viewport synchronization enabled.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setToggled(!toggled)}
                className={`px-2.5 py-1 text-[11px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} shrink-0 cursor-pointer`}
              >
                {toggled ? 'Dismissed' : 'Confirm'}
              </button>
            </div>
          </div>
        );
      }

      case 'marketing': {
        return (
          <div className="w-full text-center space-y-2.5 py-1">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-semibold border ${tc.accentSoft} rounded-full`}>
              <Sparkles className="w-3 h-3" /> {component.variant.badge}
            </span>
            <h4 className={`text-sm font-bold tracking-tight ${tc.textPrimary}`}>
              {component.archetype}
            </h4>
            <p className={`text-[11px] max-w-xs mx-auto ${tc.textSecondary}`}>
              Ship accessible React components 10× faster with zero lock-in.
            </p>
            <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} items-center justify-center gap-2 pt-1`}>
              <button
                type="button"
                onClick={() => setToggled(!toggled)}
                className={`w-full sm:w-auto px-3.5 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                Get Started Free
              </button>
              <button
                type="button"
                className={`w-full sm:w-auto px-3 py-1.5 text-xs font-medium border ${tc.surfaceSubtle} ${tc.buttonRadius}`}
              >
                Live Demo
              </button>
            </div>
          </div>
        );
      }

      case 'auth': {
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className={`w-4 h-4 ${tc.accentText}`} />
                <span className={`text-xs font-semibold ${tc.textPrimary}`}>{component.archetype}</span>
              </div>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>SSO / Passkey</span>
            </div>
            <input
              type="email"
              placeholder="developer@nvault.dev"
              className={`w-full px-3 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius}`}
            />
            <button
              type="button"
              onClick={() => setToggled(!toggled)}
              className={`w-full py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} flex items-center justify-center gap-1.5 cursor-pointer`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>{toggled ? 'Authenticated ✓' : 'Continue with Passkey'}</span>
            </button>
          </div>
        );
      }

      case 'ecommerce': {
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <span className={`text-[10px] uppercase tracking-wider font-semibold ${tc.accentText}`}>
                  In Stock
                </span>
                <h4 className={`text-xs font-bold ${tc.textPrimary}`}>{component.archetype}</h4>
              </div>
              <span className={`text-sm font-extrabold font-mono ${tc.textPrimary}`}>$49.00</span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                {['bg-indigo-500', 'bg-emerald-500', 'bg-rose-500'].map((c, i) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedTab(i)}
                    className={`w-4 h-4 rounded-full ${c} ${
                      selectedTab === i ? 'ring-2 ring-offset-1 ring-white' : 'opacity-60'
                    } cursor-pointer`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setToggled(!toggled)}
                className={`px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} inline-flex items-center gap-1.5 cursor-pointer`}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>{toggled ? 'Added' : 'Add to Bag'}</span>
              </button>
            </div>
          </div>
        );
      }

      case 'ai-chat': {
        return (
          <div className="w-full space-y-2.5">
            <div className={`p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} text-xs space-y-1`}>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-semibold ${tc.accentText} flex items-center gap-1`}>
                  <Cpu className="w-3 h-3" /> NvAULT AI Agent
                </span>
                <span className={`text-[10px] font-mono ${tc.textMuted}`}>142 tok/s</span>
              </div>
              <p className={`text-[11px] ${tc.textSecondary}`}>
                Generated responsive {component.archetype.toLowerCase()} with dark/light tokens.
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                placeholder="Ask AI to refine variant..."
                className={`flex-1 px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius}`}
              />
              <button
                type="button"
                onClick={() => setToggled(!toggled)}
                className={`p-1.5 text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      }

      case 'feedback-states':
      default: {
        return (
          <div className="w-full text-center py-2 space-y-2">
            <div className={`w-8 h-8 mx-auto flex items-center justify-center border ${tc.accentSoft} ${tc.buttonRadius}`}>
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h5 className={`text-xs font-semibold ${tc.textPrimary}`}>{component.archetype}</h5>
              <p className={`text-[11px] ${tc.textMuted}`}>Ready for zero-data or skeleton fallback</p>
            </div>
            <button
              type="button"
              onClick={() => setToggled(!toggled)}
              className={`px-3 py-1 text-[11px] font-medium border ${tc.surfaceSubtle} ${tc.buttonRadius} inline-flex items-center gap-1 cursor-pointer`}
            >
              <RefreshCw className={`w-3 h-3 ${toggled ? 'animate-spin' : ''}`} />
              <span>{toggled ? 'Reloading...' : 'Retry Action'}</span>
            </button>
          </div>
        );
      }
    }
  };

  return (
    <div className={`w-full ${tc.stageBg} p-3.5 transition-colors duration-200 flex items-center justify-center min-h-[190px]`}>
      <div
        className={`w-full transition-all duration-300 ${
          settings.viewport === 'mobile'
            ? 'max-w-[320px]'
            : settings.viewport === 'tablet'
            ? 'max-w-[520px]'
            : 'max-w-full'
        }`}
      >
        <div className={`w-full ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} transition-all`}>
          {renderByCategory()}
        </div>
      </div>
    </div>
  );
};
