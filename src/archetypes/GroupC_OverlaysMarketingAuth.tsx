import React, { useState } from 'react';
import {
  Layers, X, Check, Bell, User, Sparkles, Command, Megaphone, AlertTriangle,
  Copy, Share2, Smile, Maximize2, Edit3, Cookie, ArrowRight, Play, ShieldCheck,
  KeyRound, Smartphone, Mail, Building2, CheckCircle2, Users, Laptop, Lock,
  Globe, Star, Terminal, GitBranch, TrendingUp, HelpCircle, ChevronDown,
  ExternalLink, RefreshCw, Trash2, Eye, MoreHorizontal, Send, Zap, Clock
} from 'lucide-react';
import { PlaygroundSettings, VaultComponent } from '../data/registry';
import { resolveThemeClasses, ThemeClasses } from '../utils/themeEngine';

function getVariantLayoutModifiers(variantIndex: number, tc: ThemeClasses) {
  const toneConfigs = [
    { tag: 'Glassmorphic Blur', headerStyle: 'backdrop-blur-md bg-white/5 border-b border-white/10', pill: 'rounded-full', accentBar: 'h-0.5 bg-gradient-to-r from-indigo-500/60 via-cyan-400/60 to-transparent' },
    { tag: 'Minimal Studio', headerStyle: 'border-b border-transparent', pill: 'rounded', accentBar: 'h-px bg-zinc-500/20' },
    { tag: '1px Hairline Grid', headerStyle: 'border-b border-dashed border-zinc-500/30', pill: 'rounded-none', accentBar: 'h-0.5 bg-zinc-500/40' },
    { tag: 'Layered Elevation', headerStyle: 'shadow-inner bg-black/10 border-b border-zinc-500/15', pill: 'rounded-lg', accentBar: 'h-1 bg-indigo-500/40' },
    { tag: 'Aurora Mesh', headerStyle: 'bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-pink-500/15 border-b border-white/10', pill: 'rounded-full', accentBar: 'h-1 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-amber-400' },
    { tag: 'Neo-Brutalist', headerStyle: 'border-b-2 border-current font-mono uppercase tracking-wider', pill: 'rounded-none border border-current', accentBar: 'h-1.5 bg-current' },
    { tag: 'Tactile Matte', headerStyle: `${tc.surfaceSubtle} border-b`, pill: 'rounded-xl', accentBar: 'h-0.5 bg-zinc-400/30' },
    { tag: 'Cyber Pulse Neon', headerStyle: `border-b ${tc.accentBorder} shadow-[0_0_12px_rgba(99,102,241,0.25)]`, pill: 'rounded-md', accentBar: `h-0.5 ${tc.accentBg}` },
    { tag: 'Dual-Split Deck', headerStyle: 'grid grid-cols-2 items-center border-b border-zinc-500/20', pill: 'rounded-lg', accentBar: 'h-1 bg-gradient-to-r from-emerald-500 to-cyan-500' },
    { tag: 'Micro-Interactive', headerStyle: 'hover:bg-white/5 transition-colors border-b border-zinc-500/20', pill: 'rounded-full', accentBar: `h-0.5 ${tc.accentBg} animate-pulse` },
  ];
  return toneConfigs[variantIndex % 10] || toneConfigs[0];
}

export const GroupCRenderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const vMod = getVariantLayoutModifiers(component.variantIndex, tc);
  const vIdx = component.variantIndex;
  const aIdx = component.archetypeIndex;

  // Shared interactive states across Group C archetypes
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState(vIdx % 3);
  const [count, setCount] = useState(12 + vIdx * 3);
  const [inputVal, setInputVal] = useState('');
  const [copied, setCopied] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(vIdx % 4);
  const [checkedItems, setCheckedItems] = useState<boolean[]>([true, vIdx % 2 === 0, false, vIdx > 4]);
  const [otp, setOtp] = useState<string[]>(['7', '3', '9', String(vIdx), '', '']);
  const [sliderVal, setSliderVal] = useState(25 + vIdx * 7);

  const toggleCheck = (i: number) => {
    const next = [...checkedItems];
    next[i] = !next[i];
    setCheckedItems(next);
  };

  const triggerCopy = (text?: string) => {
    if (text && typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  // ============================================================================
  // CATEGORY 1: OVERLAYS (16 Archetypes, 0..15)
  // ============================================================================
  if (component.category === 'overlays') {
    switch (aIdx) {
      // 0: Glass Modal Dialog
      case 0:
        return (
          <div className="w-full space-y-2.5">
            <div className={vMod.accentBar} />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`p-1.5 ${tc.accentSoft} border ${tc.buttonRadius}`}>
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <div>
                  <h4 className={`text-xs font-semibold ${tc.textPrimary}`}>
                    {['Deploy Production Release', 'Upgrade Workspace Plan', 'Enable Zero-Trust Guard', 'Export Encrypted Backup', 'Configure Webhook Secret', 'Approve Schema Migration', 'Sync Multi-Region Cluster', 'Activate AI Copilot', 'Lock Billing Period', 'Publish Public Template'][vIdx]}
                  </h4>
                  <p className={`text-[10px] ${tc.textMuted}`}>{component.codeId} • {vMod.tag}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`p-1 ${tc.textMuted} hover:${tc.textPrimary} ${tc.buttonRadius} cursor-pointer`}
                aria-label="Toggle modal"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {open ? (
              <div className={`p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} space-y-2`}>
                <p className={`text-[11px] leading-relaxed ${tc.textSecondary}`}>
                  This action will apply <span className={`font-mono font-semibold ${tc.accentText}`}>v2.{vIdx}.0-rc</span> across {vIdx + 2} edge nodes with instant rollback protection.
                </p>
                <div className="flex items-center justify-between text-[10px]">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkedItems[0]}
                      onChange={() => toggleCheck(0)}
                      className="rounded accent-indigo-500"
                    />
                    <span className={tc.textSecondary}>Notify Slack #releases</span>
                  </label>
                  <span className={`font-mono ${tc.accentText}`}>~{12 + vIdx * 2}s downtime</span>
                </div>
              </div>
            ) : (
              <div className={`p-2 text-center text-[11px] border border-dashed ${tc.surfaceSubtle} ${tc.buttonRadius} ${tc.textMuted}`}>
                Dialog minimized — click Confirm or X to restore
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`px-2.5 py-1 text-[11px] font-medium border ${tc.surfaceSubtle} ${tc.textSecondary} ${tc.buttonRadius} cursor-pointer`}
              >
                {open ? 'Minimize' : 'Restore'}
              </button>
              <button
                type="button"
                onClick={() => setCount(count + 1)}
                className={`px-3 py-1 text-[11px] font-medium text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} flex items-center gap-1 cursor-pointer`}
              >
                <Check className="w-3 h-3" /> Confirm ({count})
              </button>
            </div>
          </div>
        );

      // 1: Slide-Over Detail Drawer
      case 1:
        return (
          <div className="w-full flex flex-col @sm:flex-row gap-2.5 items-stretch">
            <div className={`flex-1 p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} flex flex-col justify-between`}>
              <div className="space-y-1">
                <span className={`text-[10px] font-mono uppercase ${tc.textMuted}`}>Main Canvas</span>
                <p className={`text-xs font-medium ${tc.textPrimary}`}>Order #NV-{8420 + vIdx}</p>
                <p className={`text-[10px] ${tc.textSecondary}`}>Click inspect tabs on the slide-over inspector drawer.</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`mt-2 self-start px-2.5 py-1 text-[10px] font-semibold border ${tc.accentSoft} ${tc.buttonRadius} cursor-pointer`}
              >
                {open ? 'Hide Drawer →' : '← Open Drawer'}
              </button>
            </div>

            {open && (
              <div className={`w-full @sm:w-56 p-2.5 border-l-2 ${tc.accentBorder} ${tc.surfaceSubtle} ${tc.buttonRadius} space-y-2`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold ${tc.textPrimary}`}>Inspector • {component.variant.label}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 ${tc.accentSoft} border ${vMod.pill}`}>LIVE</span>
                </div>
                <div className="grid grid-cols-3 gap-1 text-[10px]">
                  {['Meta', 'Logs', 'Diff'].map((t, i) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(i)}
                      className={`py-1 font-medium ${tc.buttonRadius} cursor-pointer ${
                        tab === i ? `${tc.accentBg} text-white` : `${tc.textMuted} hover:${tc.textPrimary}`
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className={`text-[10px] font-mono p-2 ${tc.inputBg} border ${tc.buttonRadius}`}>
                  {tab === 0 && `region: us-east-${vIdx + 1}\nlatency: ${14 + vIdx}ms`}
                  {tab === 1 && `[200 OK] GET /v1/vault/${vIdx}\n[201] POST /audit`}
                  {tab === 2 && `+ replicas: ${vIdx + 2}\n- replicas: 1`}
                </div>
              </div>
            )}
          </div>
        );

      // 2: Stacked Toast Notification
      case 2: {
        const toasts = [
          { title: `Deployment #${104 + vIdx} succeeded`, meta: '2s ago • Edge CDN', status: 'emerald' },
          { title: `Webhook retry scheduled (attempt ${vIdx + 1})`, meta: '18s ago • Queue #4', status: 'amber' },
          { title: `API rate threshold at ${70 + vIdx * 2}%`, meta: '1m ago • Guard', status: 'indigo' }
        ];
        return (
          <div className="w-full space-y-1.5">
            <div className="flex items-center justify-between text-[10px] mb-1">
              <span className={`font-semibold ${tc.textSecondary}`}>{component.codeId} • Notification Stack ({count})</span>
              <button
                type="button"
                onClick={() => setCount(count + 1)}
                className={`px-2 py-0.5 text-[10px] font-medium text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                + Push Toast
              </button>
            </div>
            {toasts.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                className={`p-2.5 border ${
                  selectedIdx === idx ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
                } ${tc.buttonRadius} flex items-center justify-between gap-2 transition-all cursor-pointer`}
                style={{ transform: `scale(${1 - idx * 0.02})`, opacity: 1 - idx * 0.12 }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Bell className={`w-3.5 h-3.5 shrink-0 ${tc.accentText}`} />
                  <div className="truncate">
                    <p className={`text-xs font-medium truncate ${tc.textPrimary}`}>{item.title}</p>
                    <p className={`text-[10px] ${tc.textMuted}`}>{item.meta}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 border ${tc.surfaceSubtle} ${vMod.pill}`}>
                  #{count - idx}
                </span>
              </div>
            ))}
          </div>
        );
      }

      // 3: Rich Profile Popover
      case 3:
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 ${vMod.pill} ${tc.accentBg} text-white flex items-center justify-center font-bold text-xs relative`}>
                  {['NS', 'AK', 'EL', 'MR', 'JD', 'TC', 'SV', 'RK', 'PL', 'ZW'][vIdx]}
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-zinc-900 absolute -bottom-0.5 -right-0.5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className={`text-xs font-semibold ${tc.textPrimary}`}>
                      {['Aria Vance', 'Kaelen Thorne', 'Elena Rostova', 'Marcus Vance', 'Juno Lin', 'Tariq Chen', 'Sora Vane', 'Rhea Kapoor', 'Paxton Lee', 'Zara Wu'][vIdx]}
                    </h4>
                    <span className={`text-[9px] px-1.5 py-0.2 border ${tc.accentSoft} ${vMod.pill}`}>PRO</span>
                  </div>
                  <p className={`text-[10px] ${tc.textMuted}`}>Principal Design Architect • UTC+{vIdx}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`px-2.5 py-1 text-[11px] font-medium ${
                  open ? `${tc.accentBg} text-white` : `border ${tc.surfaceSubtle} ${tc.textPrimary}`
                } ${tc.buttonRadius} cursor-pointer`}
              >
                {open ? 'Following ✓' : '+ Follow'}
              </button>
            </div>
            <div className={`grid grid-cols-3 gap-1.5 p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius} text-center`}>
              <div>
                <p className={`text-xs font-bold ${tc.textPrimary}`}>{140 + vIdx * 12}</p>
                <p className={`text-[9px] ${tc.textMuted}`}>Components</p>
              </div>
              <div>
                <p className={`text-xs font-bold ${tc.textPrimary}`}>{(4.2 + vIdx * 0.3).toFixed(1)}k</p>
                <p className={`text-[9px] ${tc.textMuted}`}>Followers</p>
              </div>
              <div>
                <p className={`text-xs font-bold ${tc.accentText}`}>99.{vIdx}%</p>
                <p className={`text-[9px] ${tc.textMuted}`}>SLA Score</p>
              </div>
            </div>
          </div>
        );

      // 4: Keyboard Shortcut Tooltip
      case 4: {
        const shortcuts = [
          { action: 'Quick Command Launcher', keys: ['⌘', 'K'] },
          { action: 'Toggle Zen Split Preview', keys: ['⌘', '⇧', String(vIdx + 1)] },
          { action: 'Copy TSX Snippet', keys: ['⌥', 'C'] },
        ];
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
                <Command className={`w-3.5 h-3.5 ${tc.accentText}`} /> Hotkey Binding Inspector
              </span>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>{vMod.tag}</span>
            </div>
            <div className="space-y-1.5">
              {shortcuts.map((s, i) => (
                <button
                  key={s.action}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`w-full px-2.5 py-1.5 border ${
                    selectedIdx === i ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
                  } ${tc.buttonRadius} flex items-center justify-between text-left cursor-pointer`}
                >
                  <span className={`text-[11px] ${tc.textPrimary}`}>{s.action}</span>
                  <div className="flex items-center gap-1">
                    {s.keys.map((k) => (
                      <kbd
                        key={k}
                        className={`px-1.5 py-0.5 text-[10px] font-mono font-bold border ${tc.inputBg} ${tc.buttonRadius} shadow-sm`}
                      >
                        {k}
                      </kbd>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 5: System Announcement Banner
      case 5:
        return (
          <div className={`w-full p-2.5 border ${tc.accentSoft} ${tc.buttonRadius} flex flex-col @sm:flex-row @sm:items-center justify-between gap-2`}>
            <div className="flex items-center gap-2">
              <span className={`p-1.5 ${tc.accentBg} text-white ${vMod.pill} shrink-0`}>
                <Megaphone className="w-3.5 h-3.5" />
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-mono uppercase font-bold ${tc.accentText}`}>RELEASE v4.{vIdx}</span>
                  <span className={`text-xs font-semibold ${tc.textPrimary}`}>NvAULT Engine Multi-Region Sync is Live</span>
                </div>
                <p className={`text-[10px] ${tc.textSecondary}`}>Zero-config replication with sub-{15 + vIdx}ms edge reads.</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setCount(count + 1)}
                className={`px-2.5 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${vMod.pill} flex items-center gap-1 cursor-pointer`}
              >
                Explore ({count}) <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        );

      // 6: Destructive Confirm Modal
      case 6: {
        const targetSlug = `prod-vault-cluster-0${vIdx + 1}`;
        const matches = inputVal.trim() === targetSlug;
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-start gap-2.5">
              <div className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400 shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className={`text-xs font-semibold ${tc.textPrimary}`}>Permanently Purge Cluster?</h4>
                <p className={`text-[10px] ${tc.textSecondary}`}>
                  Type <code className="font-mono font-bold text-rose-400 select-all">{targetSlug}</code> or click Autofill to unlock purge.
                </p>
              </div>
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={targetSlug}
                className={`flex-1 px-2.5 py-1.5 text-xs font-mono border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
              />
              <button
                type="button"
                onClick={() => setInputVal(targetSlug)}
                className={`px-2 py-1 text-[10px] border ${tc.surfaceSubtle} ${tc.textSecondary} ${tc.buttonRadius} cursor-pointer`}
              >
                Autofill
              </button>
            </div>
            <button
              type="button"
              disabled={!matches}
              onClick={() => setInputVal('PURGED ✓')}
              className={`w-full py-1.5 text-xs font-semibold text-white ${tc.buttonRadius} transition-all ${
                matches ? 'bg-rose-600 hover:bg-rose-500 cursor-pointer' : 'bg-rose-600/30 opacity-50 cursor-not-allowed'
              }`}
            >
              {matches ? 'Confirm Permanent Deletion' : 'Locked — Match Cluster Name Above'}
            </button>
          </div>
        );
      }

      // 7: Right-Click Context Menu
      case 7: {
        const items = [
          { label: 'Duplicate Component Layer', shortcut: '⌘D', icon: Copy },
          { label: 'Inspect Accessibility Tree', shortcut: '⌥A', icon: Eye },
          { label: 'Export Interactive Storybook', shortcut: '⇧E', icon: Share2 },
          { label: 'Delete Selected Frame', shortcut: '⌫', icon: Trash2, danger: true },
        ];
        return (
          <div className="w-full space-y-1">
            <div className={`px-2.5 py-1 text-[10px] font-mono ${tc.textMuted} flex justify-between border-b ${tc.surfaceSubtle}`}>
              <span>CONTEXT MENU • {component.codeId}</span>
              <span>NODE #{vIdx + 1}</span>
            </div>
            {items.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`w-full px-2.5 py-1.5 text-xs flex items-center justify-between ${tc.buttonRadius} transition-colors cursor-pointer ${
                    item.danger
                      ? 'text-rose-400 hover:bg-rose-500/15'
                      : selectedIdx === i
                      ? `${tc.accentBg} text-white`
                      : `${tc.textPrimary} hover:bg-zinc-500/10`
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </span>
                  <kbd className="text-[10px] font-mono opacity-75">{item.shortcut}</kbd>
                </button>
              );
            })}
          </div>
        );
      }

      // 8: Mobile Pull Bottom Sheet
      case 8:
        return (
          <div className="w-full space-y-2.5">
            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={() => setTab((tab + 1) % 3)}
                className="w-10 h-1.5 rounded-full bg-zinc-500/40 hover:bg-zinc-400 cursor-pointer"
                title="Click grab handle to cycle sheet snap height"
              />
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>
                Snap Height: {['45% Compact', '75% Half-Sheet', '100% Expanded'][tab]} (tap handle)
              </span>
            </div>
            <div className={`p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} space-y-2`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold ${tc.textPrimary}`}>Quick Transfer Sheet</span>
                <span className={`text-xs font-mono font-bold ${tc.accentText}`}>${(count * 18.5).toFixed(2)}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {['+$10', '+$50', 'Max'].map((amt, i) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setCount(count + (i + 1) * 2)}
                    className={`py-1.5 text-[11px] font-semibold border ${tc.surfaceSubtle} hover:${tc.accentBorder} ${tc.buttonRadius} cursor-pointer`}
                  >
                    {amt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      // 9: Feature Spotlight Tour
      case 9: {
        const steps = [
          { title: '1. Container Query Breakpoints', desc: 'Resize any preview between Desktop, Tablet, and 375px Mobile.' },
          { title: '2. Live Accent & Theme Tokens', desc: 'Switch between 6 tailwind accents, 3 themes, and 4 radius presets.' },
          { title: '3. Copy Self-Contained TSX/JSX', desc: 'Grab zero-config code with your exact active playground tokens.' },
        ];
        const curr = steps[tab % steps.length];
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-mono px-2 py-0.5 border ${tc.accentSoft} ${vMod.pill}`}>
                TOUR STEP {(tab % 3) + 1} OF 3
              </span>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${
                      tab % 3 === i ? `w-5 ${tc.accentBg}` : 'w-1.5 bg-zinc-500/40'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div>
              <h4 className={`text-xs font-semibold ${tc.textPrimary}`}>{curr.title}</h4>
              <p className={`text-[11px] ${tc.textSecondary} mt-0.5`}>{curr.desc}</p>
            </div>
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setTab(0)}
                className={`text-[10px] ${tc.textMuted} hover:${tc.textPrimary} cursor-pointer`}
              >
                Restart Tour
              </button>
              <button
                type="button"
                onClick={() => setTab((tab + 1) % 3)}
                className={`px-3 py-1 text-[11px] font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} cursor-pointer`}
              >
                Next Spotlight →
              </button>
            </div>
          </div>
        );
      }

      // 10: Cookie Consent Floating Bar
      case 10:
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cookie className={`w-4 h-4 ${tc.accentText}`} />
                <span className={`text-xs font-semibold ${tc.textPrimary}`}>GDPR & Telemetry Preferences</span>
              </div>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>{component.codeId}</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[10px]">
              {['Essential', 'Analytics', 'Personalization'].map((cat, i) => (
                <button
                  key={cat}
                  type="button"
                  disabled={i === 0}
                  onClick={() => toggleCheck(i)}
                  className={`p-1.5 border ${
                    checkedItems[i] ? `${tc.accentSoft} ${tc.accentBorder}` : tc.surfaceSubtle
                  } ${tc.buttonRadius} flex items-center justify-between cursor-pointer`}
                >
                  <span className="truncate">{cat}</span>
                  <span>{checkedItems[i] ? '✓' : 'Off'}</span>
                </button>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCheckedItems([true, false, false])}
                className={`px-2.5 py-1 text-[10px] border ${tc.surfaceSubtle} ${tc.textSecondary} ${tc.buttonRadius} cursor-pointer`}
              >
                Necessary Only
              </button>
              <button
                type="button"
                onClick={() => setCheckedItems([true, true, true])}
                className={`px-2.5 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                Accept Selected
              </button>
            </div>
          </div>
        );

      // 11: Share Link Dialog
      case 11: {
        const shareUrl = `https://nvault.dev/s/${component.codeId.toLowerCase()}-v${vIdx + 1}`;
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
                <Share2 className={`w-3.5 h-3.5 ${tc.accentText}`} /> Share Live Component Link
              </span>
              <span className={`text-[10px] px-1.5 py-0.5 border ${tc.accentSoft} ${vMod.pill}`}>
                {checkedItems[0] ? 'Public View' : 'Team Only'}
              </span>
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className={`flex-1 px-2.5 py-1.5 text-[11px] font-mono border ${tc.inputBg} ${tc.buttonRadius}`}
              />
              <button
                type="button"
                onClick={() => triggerCopy(shareUrl)}
                className={`px-3 py-1.5 text-[11px] font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} flex items-center gap-1 cursor-pointer`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <button
                type="button"
                onClick={() => toggleCheck(0)}
                className={`${tc.accentText} font-medium cursor-pointer`}
              >
                Toggle Access ({checkedItems[0] ? 'Anyone with link' : 'SSO Required'})
              </button>
              <span className={tc.textMuted}>Expires in {7 + vIdx} days</span>
            </div>
          </div>
        );
      }

      // 12: Feedback Emoji Popover
      case 12: {
        const moods = [
          { emoji: '🤩', label: 'Love it' },
          { emoji: '⚡', label: 'Fast' },
          { emoji: '🤔', label: 'Confusing' },
          { emoji: '🐞', label: 'Bug' }
        ];
        return (
          <div className="w-full space-y-2.5">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold ${tc.textPrimary}`}>Rate {component.codeId} Experience</span>
              <span className={`text-[10px] ${tc.accentText}`}>{moods[selectedIdx]?.label}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {moods.map((m, i) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`py-2 border ${
                    selectedIdx === i ? `${tc.accentBorder} ${tc.accentSoft} scale-105` : tc.surfaceSubtle
                  } ${tc.buttonRadius} flex flex-col items-center gap-0.5 transition-all cursor-pointer`}
                >
                  <span className="text-base">{m.emoji}</span>
                  <span className={`text-[9px] ${tc.textSecondary}`}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 13: Fullscreen Media Gallery Dialog
      case 13: {
        const slides = [
          { title: 'Dashboard Dark Canvas 4K', dim: '3840×2160 • WebP', hue: 'from-indigo-600/40 to-cyan-500/40' },
          { title: 'Mobile Responsive Sheet', dim: '1170×2532 • AVIF', hue: 'from-emerald-600/40 to-teal-500/40' },
          { title: 'Design System Token Matrix', dim: '2560×1440 • SVG', hue: 'from-fuchsia-600/40 to-rose-500/40' },
        ];
        const cur = slides[tab % slides.length];
        return (
          <div className="w-full space-y-2">
            <div className={`h-24 w-full bg-gradient-to-br ${cur.hue} border ${tc.surfaceSubtle} ${tc.buttonRadius} p-2.5 flex flex-col justify-between`}>
              <div className="flex items-center justify-between text-[10px]">
                <span className="px-2 py-0.5 rounded bg-black/50 text-white font-mono">{cur.dim}</span>
                <span className="px-2 py-0.5 rounded bg-black/50 text-white font-mono">Asset {(tab % 3) + 1}/3</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white drop-shadow">{cur.title}</span>
                <button
                  type="button"
                  onClick={() => setTab((tab + 1) % 3)}
                  className={`px-2.5 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
                >
                  Next Asset →
                </button>
              </div>
            </div>
          </div>
        );
      }

      // 14: Command Action Sheet
      case 14: {
        const cmds = [
          `Run production build (batch #${component.batchNumber})`,
          'Purge edge CDN cache globally',
          'Switch default workspace theme token',
        ];
        return (
          <div className="w-full space-y-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type a command or filter actions..."
              className={`w-full px-3 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
            />
            <div className="space-y-1">
              {cmds
                .filter((c) => c.toLowerCase().includes(inputVal.toLowerCase()))
                .map((c, i) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedIdx(i)}
                    className={`w-full px-2.5 py-1.5 text-left text-[11px] flex items-center justify-between border ${
                      selectedIdx === i ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
                    } ${tc.buttonRadius} cursor-pointer`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Zap className={`w-3 h-3 ${tc.accentText}`} /> {c}
                    </span>
                    <span className="text-[10px] font-mono opacity-60">↵</span>
                  </button>
                ))}
            </div>
          </div>
        );
      }

      // 15: Inline Rename Popover
      default: {
        const currentName = inputVal || `${component.archetype.replace(/\s+/g, '-')}-v${vIdx + 1}.tsx`;
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
                <Edit3 className={`w-3.5 h-3.5 ${tc.accentText}`} /> Rename Resource
              </span>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>{component.codeId}</span>
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={currentName}
                onChange={(e) => setInputVal(e.target.value)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-mono border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
              />
              <button
                type="button"
                onClick={() => triggerCopy(currentName)}
                className={`px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                {copied ? 'Saved ✓' : 'Save'}
              </button>
            </div>
          </div>
        );
      }
    }
  }

  // ============================================================================
  // CATEGORY 2: MARKETING (20 Archetypes, 0..19)
  // ============================================================================
  if (component.category === 'marketing') {
    switch (aIdx) {
      // 0: SaaS Split Hero Section
      case 0:
        return (
          <div className="w-full grid grid-cols-1 @sm:grid-cols-5 gap-3 items-center">
            <div className="@sm:col-span-3 space-y-2">
              <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold border ${tc.accentSoft} ${vMod.pill}`}>
                <Sparkles className="w-3 h-3" /> {component.codeId} • {vMod.tag}
              </div>
              <h3 className={`text-sm @sm:text-base font-bold tracking-tight ${tc.textPrimary}`}>
                Ship 2,000+ Adaptive UI Primitives in Minutes
              </h3>
              <p className={`text-[11px] ${tc.textSecondary}`}>
                Zero-dependency React & Tailwind components engineered for dark/light contrast and mobile container queries.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setCount(count + 1)}
                  className={`px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} cursor-pointer`}
                >
                  Start Building ({count})
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  className={`px-2.5 py-1.5 text-xs border ${tc.surfaceSubtle} ${tc.textPrimary} ${tc.buttonRadius} cursor-pointer`}
                >
                  {open ? 'Hide Live Metrics' : 'View Metrics'}
                </button>
              </div>
            </div>
            <div className={`@sm:col-span-2 p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} space-y-1.5 font-mono text-[10px]`}>
              <div className="flex justify-between">
                <span className={tc.textMuted}>BUNDLE</span>
                <span className="text-emerald-400 font-bold">{1.8 + vIdx * 0.2} kB gzip</span>
              </div>
              <div className="flex justify-between">
                <span className={tc.textMuted}>WCAG</span>
                <span className={tc.accentText}>AAA Ready</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-zinc-500/20 overflow-hidden">
                <div className={`h-full ${tc.accentBg}`} style={{ width: `${78 + vIdx * 2}%` }} />
              </div>
            </div>
          </div>
        );

      // 1: 3-Column Feature Grid
      case 1: {
        const feats = [
          { title: 'Container Queries', stat: '@sm / @md', icon: Layers },
          { title: '6 Accent Palettes', stat: 'Live Tokens', icon: Sparkles },
          { title: 'Zero Runtime CSS', stat: 'Pure Tailwind', icon: Zap },
        ];
        return (
          <div className="w-full grid grid-cols-1 @sm:grid-cols-3 gap-2">
            {feats.map((f, i) => {
              const Icon = f.icon;
              return (
                <button
                  key={f.title}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`p-2.5 text-left border ${
                    selectedIdx === i ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
                  } ${tc.buttonRadius} space-y-1 transition-all cursor-pointer`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`w-3.5 h-3.5 ${tc.accentText}`} />
                    <span className="text-[9px] font-mono opacity-75">{f.stat}</span>
                  </div>
                  <p className={`text-xs font-semibold ${tc.textPrimary}`}>{f.title}</p>
                </button>
              );
            })}
          </div>
        );
      }

      // 2: Bento Product Showcase
      case 2:
        return (
          <div className="w-full grid grid-cols-3 gap-2">
            <div className={`col-span-2 p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} flex flex-col justify-between`}>
              <span className={`text-[10px] font-mono ${tc.accentText}`}>BENTO CELL A • {vMod.tag}</span>
              <p className={`text-xs font-bold ${tc.textPrimary} mt-1`}>Real-Time Edge Telemetry</p>
              <p className={`text-[10px] ${tc.textSecondary}`}>99.9{vIdx}% uptime across 34 regions.</p>
            </div>
            <button
              type="button"
              onClick={() => setCount(count + 5)}
              className={`p-2.5 border ${tc.accentSoft} ${tc.buttonRadius} flex flex-col justify-between text-left cursor-pointer`}
            >
              <span className="text-[10px] font-mono">RPS</span>
              <span className={`text-sm font-bold font-mono ${tc.accentText}`}>{count * 12}</span>
              <span className="text-[9px] opacity-75">+ Boost</span>
            </button>
          </div>
        );

      // 3: Trusted Logo Cloud
      case 3: {
        const brands = ['VERCEL', 'STRIPE', 'LINEAR', 'RAYCAST', 'SUPABASE', 'FIGMA'];
        return (
          <div className="w-full space-y-2 text-center">
            <p className={`text-[10px] font-mono uppercase tracking-wider ${tc.textMuted}`}>
              Trusted by {120 + vIdx * 15}+ engineering teams worldwide
            </p>
            <div className="grid grid-cols-3 @sm:grid-cols-6 gap-1.5">
              {brands.map((b, i) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`py-1.5 px-2 text-[10px] font-mono font-bold border ${
                    selectedIdx === i ? `${tc.accentBorder} ${tc.accentText}` : `${tc.surfaceSubtle} ${tc.textSecondary}`
                  } ${tc.buttonRadius} cursor-pointer`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 4: Interactive FAQ Accordion
      case 4: {
        const faqs = [
          { q: 'Can I copy self-contained TSX or JSX?', a: 'Yes — toggle TSX or JSX in the right drawer to copy production code.' },
          { q: 'Do components support light, dark, and high-contrast?', a: 'Every component dynamically resolves theme tokens via resolveThemeClasses().' },
          { q: 'How are mobile viewports handled?', a: 'All layouts use @container queries and stack cleanly at 375px.' },
        ];
        return (
          <div className="w-full space-y-1.5">
            {faqs.map((item, i) => (
              <div key={item.q} className={`border ${tc.surfaceSubtle} ${tc.buttonRadius} overflow-hidden`}>
                <button
                  type="button"
                  onClick={() => setTab(tab === i ? -1 : i)}
                  className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between ${tc.textPrimary} cursor-pointer`}
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${tab === i ? 'rotate-180' : ''}`} />
                </button>
                {tab === i && (
                  <div className={`px-3 pb-2 text-[11px] ${tc.textSecondary} border-t ${tc.surfaceSubtle} pt-1.5`}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        );
      }

      // 5: Gradient CTA Banner
      case 5:
        return (
          <div className={`w-full p-3 border ${tc.accentSoft} ${tc.buttonRadius} bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-cyan-500/15 flex flex-col @sm:flex-row @sm:items-center justify-between gap-2.5`}>
            <div>
              <span className={`text-[10px] font-mono uppercase ${tc.accentText}`}>{component.codeId} • INSTANT ACCESS</span>
              <h4 className={`text-sm font-bold ${tc.textPrimary}`}>Unlock All 100 Component Batches Today</h4>
            </div>
            <button
              type="button"
              onClick={() => setCopied(!copied)}
              className={`px-3.5 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${vMod.pill} shrink-0 cursor-pointer`}
            >
              {copied ? 'Activated ✓' : 'Claim Free Key →'}
            </button>
          </div>
        );

      // 6: Newsletter Capture Box
      case 6:
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold ${tc.textPrimary}`}>Weekly UI Architecture Digest</span>
              <span className={`text-[10px] font-mono ${tc.accentText}`}>{14 + vIdx}.2k subscribers</span>
            </div>
            <div className="flex gap-1.5">
              <input
                type="email"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="engineer@company.com"
                className={`flex-1 px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
              />
              <button
                type="button"
                onClick={() => triggerCopy(inputVal || 'subscribed')}
                className={`px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                {copied ? 'Joined ✓' : 'Subscribe'}
              </button>
            </div>
          </div>
        );

      // 7: Multi-Column Mega Footer
      case 7:
        return (
          <div className="w-full space-y-2">
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div>
                <p className={`font-semibold ${tc.textPrimary} mb-1`}>Product</p>
                <p className={tc.textSecondary}>2,000 Components</p>
                <p className={tc.textSecondary}>Theme Engine</p>
              </div>
              <div>
                <p className={`font-semibold ${tc.textPrimary} mb-1`}>Developers</p>
                <p className={tc.textSecondary}>TSX / JSX Export</p>
                <p className={tc.textSecondary}>CLI Generator</p>
              </div>
              <div>
                <p className={`font-semibold ${tc.textPrimary} mb-1`}>Status</p>
                <span className="inline-flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> All Systems Go
                </span>
              </div>
            </div>
          </div>
        );

      // 8: Plan Comparison Section
      case 8: {
        const annual = checkedItems[0];
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold ${tc.textPrimary}`}>Compare Workspace Tiers</span>
              <button
                type="button"
                onClick={() => toggleCheck(0)}
                className={`px-2 py-0.5 text-[10px] font-semibold border ${tc.accentSoft} ${vMod.pill} cursor-pointer`}
              >
                {annual ? 'Annual (Save 20%)' : 'Monthly Billing'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className={`p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <p className={`text-xs font-semibold ${tc.textPrimary}`}>Starter</p>
                <p className={`text-sm font-bold font-mono ${tc.textPrimary}`}>${annual ? 19 : 24}/mo</p>
              </div>
              <div className={`p-2.5 border ${tc.accentBorder} ${tc.accentSoft} ${tc.buttonRadius}`}>
                <p className={`text-xs font-semibold ${tc.textPrimary}`}>Enterprise Vault</p>
                <p className={`text-sm font-bold font-mono ${tc.accentText}`}>${annual ? 79 : 99}/mo</p>
              </div>
            </div>
          </div>
        );
      }

      // 9: Founder Quote Spotlight
      case 9:
        return (
          <div className={`w-full p-2.5 border-l-4 ${tc.accentBorder} ${tc.surfaceSubtle} ${tc.buttonRadius} space-y-1.5`}>
            <p className={`text-xs italic ${tc.textPrimary}`}>
              "NvAULT cut our frontend prototyping cycle from 3 weeks to 40 minutes with zero CSS regressions."
            </p>
            <div className="flex items-center justify-between text-[10px]">
              <span className={`font-semibold ${tc.textSecondary}`}>— Elena Rostova, VP Engineering @ Linear</span>
              <span className={`font-mono ${tc.accentText}`}>★★★★★</span>
            </div>
          </div>
        );

      // 10: Stats Counter Banner
      case 10:
        return (
          <div className="w-full grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'UI Components', val: '2,000' },
              { label: 'Curated Batches', val: '100' },
              { label: 'Avg FPS', val: `${60 + (vIdx % 2) * 60}Hz` },
            ].map((s) => (
              <div key={s.label} className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <p className={`text-sm font-bold font-mono ${tc.accentText}`}>{s.val}</p>
                <p className={`text-[10px] ${tc.textMuted}`}>{s.label}</p>
              </div>
            ))}
          </div>
        );

      // 11: Video Demo Showcase
      case 11:
        return (
          <div className={`w-full p-3 border ${tc.surfaceSubtle} ${tc.buttonRadius} flex items-center justify-between`}>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`w-9 h-9 ${vMod.pill} ${tc.accentBg} text-white flex items-center justify-center cursor-pointer`}
              >
                <Play className="w-4 h-4 fill-current" />
              </button>
              <div>
                <p className={`text-xs font-semibold ${tc.textPrimary}`}>
                  {open ? 'Playing: NvAULT Engine Walkthrough (02:14)' : 'Paused: Click Play to Preview'}
                </p>
                <p className={`text-[10px] ${tc.textMuted}`}>4K 60fps • Interactive Transcript Ready</p>
              </div>
            </div>
            <span className={`text-[10px] font-mono px-2 py-0.5 border ${tc.accentSoft} ${vMod.pill}`}>
              {open ? '● LIVE' : 'HD'}
            </span>
          </div>
        );

      // 12: Integration Ecosystem Ring
      case 12: {
        const apps = ['React 19', 'Tailwind v4', 'Vite 6', 'TypeScript', 'Lucide', 'Radix A11y'];
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className={`font-semibold ${tc.textPrimary}`}>First-Class Stack Integrations</span>
              <span className={`text-[10px] font-mono ${tc.accentText}`}>{apps[selectedIdx % apps.length]}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {apps.map((app, i) => (
                <button
                  key={app}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`px-2.5 py-1 text-[10px] font-medium border ${
                    selectedIdx === i ? `${tc.accentBg} text-white` : `${tc.surfaceSubtle} ${tc.textSecondary}`
                  } ${vMod.pill} cursor-pointer`}
                >
                  {app}
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 13: Customer Story Carousel
      case 13: {
        const stories = [
          { co: 'Raycast', metric: '3.4× faster UI delivery', author: 'Thomas P.' },
          { co: 'Supabase', metric: '98% bundle reduction', author: 'Paul C.' },
          { co: 'Vercel', metric: 'Zero hydration mismatches', author: 'Lee R.' },
        ];
        const st = stories[tab % stories.length];
        return (
          <div className="w-full flex items-center justify-between gap-2">
            <div>
              <span className={`text-[10px] font-mono uppercase ${tc.accentText}`}>{st.co} Case Study</span>
              <p className={`text-xs font-bold ${tc.textPrimary}`}>{st.metric}</p>
              <p className={`text-[10px] ${tc.textMuted}`}>Verified by {st.author}</p>
            </div>
            <button
              type="button"
              onClick={() => setTab((tab + 1) % stories.length)}
              className={`px-2.5 py-1 text-[10px] font-semibold border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
            >
              Next Story ({(tab % stories.length) + 1}/3) →
            </button>
          </div>
        );
      }

      // 14: Launch Countdown Hero
      case 14:
        return (
          <div className="w-full flex items-center justify-between gap-2">
            <div>
              <span className={`text-[10px] font-mono ${tc.accentText}`}>BATCH #{component.batchNumber} DROP</span>
              <h4 className={`text-xs font-bold ${tc.textPrimary}`}>Next Major Release Countdown</h4>
            </div>
            <div className="flex gap-1.5 font-mono text-xs">
              {['04d', '18h', `${29 + vIdx}m`, `${42 - vIdx}s`].map((unit) => (
                <span key={unit} className={`px-2 py-1 border ${tc.surfaceSubtle} ${tc.buttonRadius} font-bold ${tc.accentText}`}>
                  {unit}
                </span>
              ))}
            </div>
          </div>
        );

      // 15: Interactive ROI Calculator
      case 15:
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className={`font-semibold ${tc.textPrimary}`}>Team Size: {sliderVal} Engineers</span>
              <span className={`font-mono font-bold ${tc.accentText}`}>Saves ${(sliderVal * 1450).toLocaleString()}/yr</span>
            </div>
            <input
              type="range"
              min={5}
              max={150}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
        );

      // 16: Developer CLI Hero
      case 16: {
        const cmd = `npx nvault@latest add ${component.codeId.toLowerCase()} --${settings.theme}`;
        return (
          <div className="w-full flex items-center justify-between gap-2 p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs">
            <div className="flex items-center gap-2 truncate">
              <Terminal className={`w-3.5 h-3.5 shrink-0 ${tc.accentText}`} />
              <span className="truncate">{cmd}</span>
            </div>
            <button
              type="button"
              onClick={() => triggerCopy(cmd)}
              className={`px-2 py-0.5 text-[10px] ${tc.accentBg} text-white rounded shrink-0 cursor-pointer`}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        );
      }

      // 17: Open-Source GitHub Banner
      case 17:
        return (
          <div className="w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GitBranch className={`w-4 h-4 ${tc.accentText}`} />
              <div>
                <p className={`text-xs font-semibold ${tc.textPrimary}`}>nvault-org / ui-engine</p>
                <p className={`text-[10px] ${tc.textMuted}`}>MIT Licensed • TypeScript Strict</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCount(count + 1)}
              className={`px-2.5 py-1 text-xs font-mono font-semibold border ${tc.accentSoft} ${tc.buttonRadius} flex items-center gap-1 cursor-pointer`}
            >
              <Star className="w-3.5 h-3.5 fill-current" /> {(12.4 + count * 0.1).toFixed(1)}k
            </button>
          </div>
        );

      // 18: Case Study Metric Strip
      case 18:
        return (
          <div className="w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span className={`text-xs font-semibold ${tc.textPrimary}`}>Conversion Lift After NvAULT Migration</span>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400">+{42 + vIdx * 3}% CR</span>
          </div>
        );

      // 19: Sticky Announcement Bar
      default:
        return (
          <div className={`w-full px-3 py-1.5 border ${tc.accentSoft} ${vMod.pill} flex items-center justify-between text-xs`}>
            <span className="truncate font-medium">
              ✨ New in Batch #{component.batchNumber}: {component.archetype} ({vMod.tag})
            </span>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className={`ml-2 font-semibold ${tc.accentText} shrink-0 cursor-pointer`}
            >
              {open ? 'Changelog →' : 'Dismissed'}
            </button>
          </div>
        );
    }
  }

  // ============================================================================
  // CATEGORY 3: AUTH & ONBOARDING (12 Archetypes, 0..11)
  // ============================================================================
  switch (aIdx) {
    // 0: Passkey & OAuth Login
    case 0:
      return (
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <h4 className={`text-xs font-semibold ${tc.textPrimary}`}>Sign in to NvAULT Cloud</h4>
              <p className={`text-[10px] ${tc.textMuted}`}>Hardware FIDO2 Passkey or Enterprise OAuth</p>
            </div>
            <KeyRound className={`w-4 h-4 ${tc.accentText}`} />
          </div>
          <button
            type="button"
            onClick={() => setCopied(!copied)}
            className={`w-full py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} flex items-center justify-center gap-1.5 cursor-pointer`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {copied ? 'Authenticated via TouchID ✓' : 'Continue with Biometric Passkey'}
          </button>
          <div className="grid grid-cols-2 gap-1.5">
            {['GitHub SSO', 'Google Workspace'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSelectedIdx(p === 'GitHub SSO' ? 0 : 1)}
                className={`py-1 text-[11px] font-medium border ${tc.surfaceSubtle} ${tc.textSecondary} ${tc.buttonRadius} cursor-pointer`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      );

    // 1: Split Screen Sign-Up
    case 1:
      return (
        <div className="w-full grid grid-cols-1 @sm:grid-cols-5 gap-2.5 items-center">
          <div className="@sm:col-span-3 space-y-1.5">
            <span className={`text-[10px] font-mono ${tc.accentText}`}>CREATE WORKSPACE • {component.codeId}</span>
            <input
              type="email"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="founder@startup.io"
              className={`w-full px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius}`}
            />
            <button
              type="button"
              onClick={() => setCopied(true)}
              className={`w-full py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {copied ? 'Account Provisioned ✓' : 'Provision Free Sandbox'}
            </button>
          </div>
          <div className={`@sm:col-span-2 p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} text-[10px] space-y-1`}>
            <p className={`font-semibold ${tc.textPrimary}`}>Included Free:</p>
            <p className={tc.textSecondary}>✓ 2,000 UI primitives</p>
            <p className={tc.textSecondary}>✓ Unlimited TSX exports</p>
          </div>
        </div>
      );

    // 2: 2FA Authenticator Prompt
    case 2:
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Smartphone className={`w-3.5 h-3.5 ${tc.accentText}`} /> 6-Digit TOTP Code
            </span>
            <span className="text-[10px] font-mono text-emerald-400">00:{28 - vIdx}s</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {otp.map((d, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={d}
                onChange={(e) => {
                  const next = [...otp];
                  next[i] = e.target.value.slice(-1);
                  setOtp(next);
                }}
                className={`h-8 text-center font-mono text-xs font-bold border ${tc.inputBg} ${tc.buttonRadius}`}
              />
            ))}
          </div>
        </div>
      );

    // 3: Magic Link Sent View
    case 3:
      return (
        <div className="w-full flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <span className={`p-2 ${tc.accentSoft} border ${vMod.pill}`}>
              <Mail className="w-4 h-4" />
            </span>
            <div>
              <h4 className={`text-xs font-semibold ${tc.textPrimary}`}>Check your inbox for a Magic Link</h4>
              <p className={`text-[10px] ${tc.textSecondary}`}>Sent to dev-team-{vIdx + 1}@nvault.dev • Valid for 15m</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className={`px-2.5 py-1 text-[10px] font-semibold border ${tc.surfaceSubtle} ${tc.buttonRadius} shrink-0 cursor-pointer`}
          >
            Resend ({count})
          </button>
        </div>
      );

    // 4: Workspace Organization Picker
    case 4: {
      const orgs = [
        { name: 'Rakkora Core Studio', role: 'Owner', members: 24 + vIdx },
        { name: 'NvAULT Enterprise Prod', role: 'Admin', members: 112 },
      ];
      return (
        <div className="w-full space-y-1.5">
          {orgs.map((o, i) => (
            <button
              key={o.name}
              type="button"
              onClick={() => setSelectedIdx(i)}
              className={`w-full p-2 border ${
                selectedIdx === i ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
              } ${tc.buttonRadius} flex items-center justify-between text-left cursor-pointer`}
            >
              <div className="flex items-center gap-2">
                <Building2 className={`w-3.5 h-3.5 ${tc.accentText}`} />
                <div>
                  <p className={`text-xs font-semibold ${tc.textPrimary}`}>{o.name}</p>
                  <p className={`text-[10px] ${tc.textMuted}`}>{o.members} seats • {o.role}</p>
                </div>
              </div>
              <span className="text-[10px] font-mono">{selectedIdx === i ? 'Active ●' : 'Switch →'}</span>
            </button>
          ))}
        </div>
      );
    }

    // 5: Onboarding Progress Checklist
    case 5: {
      const tasks = ['Connect GitHub Repository', 'Configure Brand Accent Tokens', 'Deploy First Edge Preview'];
      const doneCount = checkedItems.slice(0, 3).filter(Boolean).length;
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold ${tc.textPrimary}`}>Workspace Setup ({doneCount}/3)</span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>{Math.round((doneCount / 3) * 100)}%</span>
          </div>
          <div className="space-y-1">
            {tasks.map((t, i) => (
              <button
                key={t}
                type="button"
                onClick={() => toggleCheck(i)}
                className={`w-full px-2.5 py-1.5 text-left text-[11px] border ${tc.surfaceSubtle} ${tc.buttonRadius} flex items-center justify-between cursor-pointer`}
              >
                <span className={checkedItems[i] ? 'line-through opacity-60' : tc.textPrimary}>{t}</span>
                <CheckCircle2 className={`w-3.5 h-3.5 ${checkedItems[i] ? 'text-emerald-400' : tc.textMuted}`} />
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 6: Role & Permission Selector
    case 6: {
      const roles = ['Owner (Full RBAC)', 'Maintainer (Deploy)', 'Auditor (Read-Only)'];
      return (
        <div className="w-full space-y-1.5">
          <span className={`text-xs font-semibold ${tc.textPrimary}`}>Assign Member Security Role</span>
          <div className="grid grid-cols-3 gap-1.5">
            {roles.map((r, i) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className={`p-2 text-[10px] font-semibold border ${
                  selectedIdx === i ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
                } ${tc.buttonRadius} cursor-pointer`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 7: Invite Team Members Modal
    case 7:
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Users className={`w-3.5 h-3.5 ${tc.accentText}`} /> Invite Collaborators
            </span>
            <span className={`text-[10px] ${tc.textMuted}`}>{count} seats remaining</span>
          </div>
          <div className="flex gap-1.5">
            <input
              type="email"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="teammate@domain.com"
              className={`flex-1 px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius}`}
            />
            <button
              type="button"
              onClick={() => {
                setCount(Math.max(1, count - 1));
                setInputVal('');
              }}
              className={`px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              Send Invite
            </button>
          </div>
        </div>
      );

    // 8: Session Device Manager
    case 8:
      return (
        <div className="w-full space-y-1.5">
          <div className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius} flex items-center justify-between`}>
            <div className="flex items-center gap-2">
              <Laptop className={`w-3.5 h-3.5 ${tc.accentText}`} />
              <div>
                <p className={`text-xs font-semibold ${tc.textPrimary}`}>MacBook Pro M4 • Chrome 132</p>
                <p className={`text-[10px] ${tc.textMuted}`}>Colombo • Current Session</p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-emerald-400">Active</span>
          </div>
          {open && (
            <div className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius} flex items-center justify-between`}>
              <div>
                <p className={`text-xs font-medium ${tc.textPrimary}`}>iPhone 16 Pro • Safari iOS</p>
                <p className={`text-[10px] ${tc.textMuted}`}>Last active 2h ago</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[10px] font-semibold text-rose-400 hover:underline cursor-pointer"
              >
                Revoke
              </button>
            </div>
          )}
        </div>
      );

    // 9: API Token Generator Card
    case 9: {
      const token = `nv_live_${component.codeId.replace('-', '').toLowerCase()}_9f8a${vIdx}c2e`;
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold ${tc.textPrimary}`}>Scoped Production API Key</span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>read:vault • write:deploy</span>
          </div>
          <div className="flex gap-1.5">
            <code className={`flex-1 px-2.5 py-1.5 text-[11px] font-mono border ${tc.inputBg} ${tc.buttonRadius} truncate`}>
              {open ? token : 'nv_live_••••••••••••••••••••••••'}
            </code>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className={`px-2 py-1 text-[10px] border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
            >
              {open ? 'Hide' : 'Reveal'}
            </button>
            <button
              type="button"
              onClick={() => triggerCopy(token)}
              className={`px-2.5 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      );
    }

    // 10: Password Reset Flow
    case 10: {
      const strength = Math.min(4, Math.floor((inputVal.length + vIdx) / 3));
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Lock className={`w-3.5 h-3.5 ${tc.accentText}`} /> Set New Master Password
            </span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>Entropy Level {strength}/4</span>
          </div>
          <input
            type="password"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Enter 12+ character passphrase..."
            className={`w-full px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius}`}
          />
          <div className="grid grid-cols-4 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1 rounded-full ${i < strength ? tc.accentBg : 'bg-zinc-500/20'}`}
              />
            ))}
          </div>
        </div>
      );
    }

    // 11: SSO Domain Discovery
    default:
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Globe className={`w-3.5 h-3.5 ${tc.accentText}`} /> SAML 2.0 / OIDC Domain Discovery
            </span>
            <span className={`text-[10px] font-mono ${tc.textMuted}`}>Okta • Azure AD</span>
          </div>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="acme-corp.com"
              className={`flex-1 px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius}`}
            />
            <button
              type="button"
              onClick={() => setCopied(true)}
              className={`px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {copied ? 'IdP Verified ✓' : 'Detect SSO'}
            </button>
          </div>
        </div>
      );
  }
};

const ARCHETYPE_JSX_BODIES: Record<string, string[]> = {
  overlays: [
    // 0: Glass Modal Dialog
    `<div className="flex items-center justify-between"><span className="text-xs font-semibold">Deploy Release Modal</span><button type="button" onClick={() => setOpen(!open)} className="text-xs opacity-70">{open ? 'Minimize' : 'Restore'}</button></div>{open && <p className="text-xs opacity-80">Zero-downtime rollout across multi-region edge nodes.</p>}`,
    // 1: Slide-Over Detail Drawer
    `<div className="flex gap-2"><div className="flex-1 text-xs">Main Canvas Inspector</div>{open && <aside className="w-48 p-2 border-l text-xs">Live Edge Drawer</aside>}</div>`,
    // 2: Stacked Toast Notification
    `<div className="space-y-1.5"><div className="p-2 border rounded text-xs flex justify-between"><span>Deployment succeeded</span><span className="font-mono">#\${count}</span></div></div>`,
    // 3: Rich Profile Popover
    `<div className="flex items-center justify-between"><div className="text-xs font-semibold">Principal Architect</div><button type="button" onClick={() => setOpen(!open)} className="px-2.5 py-1 text-xs rounded border">{open ? 'Following ✓' : '+ Follow'}</button></div>`,
    // 4: Keyboard Shortcut Tooltip
    `<div className="flex items-center justify-between text-xs"><span>Quick Command Launcher</span><kbd className="px-1.5 py-0.5 font-mono border rounded">⌘K</kbd></div>`,
    // 5: System Announcement Banner
    `<div className="p-2 border rounded flex items-center justify-between text-xs"><span>Release v4 Multi-Region Sync is Live</span><button type="button" onClick={handleAction} className="font-semibold">Explore →</button></div>`,
    // 6: Destructive Confirm Modal
    `<div className="space-y-2"><p className="text-xs text-rose-400 font-semibold">Type cluster slug to unlock permanent deletion</p></div>`,
    // 7: Right-Click Context Menu
    `<div className="space-y-1 text-xs"><div className="px-2 py-1 flex justify-between"><span>Duplicate Layer</span><kbd>⌘D</kbd></div><div className="px-2 py-1 flex justify-between text-rose-400"><span>Delete Frame</span><kbd>⌫</kbd></div></div>`,
    // 8: Mobile Pull Bottom Sheet
    `<div className="space-y-2"><div className="w-10 h-1.5 rounded-full bg-zinc-500/40 mx-auto" /><div className="text-xs font-semibold text-center">Quick Transfer Bottom Sheet ($\${count * 15})</div></div>`,
    // 9: Feature Spotlight Tour
    `<div className="space-y-1 text-xs"><span className="font-mono text-[10px]">STEP 1 OF 3</span><p className="font-semibold">Container Query Breakpoints</p></div>`,
    // 10: Cookie Consent Floating Bar
    `<div className="flex items-center justify-between text-xs"><span>GDPR & Telemetry Preferences</span><button type="button" onClick={handleAction} className="px-2 py-1 border rounded">Accept Selected</button></div>`,
    // 11: Share Link Dialog
    `<div className="flex items-center gap-2 text-xs"><code className="flex-1 p-1.5 border rounded font-mono">https://nvault.dev/s/live</code></div>`,
    // 12: Feedback Emoji Popover
    `<div className="grid grid-cols-4 gap-1.5 text-center text-sm"><button type="button" className="p-1.5 border rounded">🤩</button><button type="button" className="p-1.5 border rounded">⚡</button><button type="button" className="p-1.5 border rounded">🤔</button><button type="button" className="p-1.5 border rounded">🐞</button></div>`,
    // 13: Fullscreen Media Gallery Dialog
    `<div className="h-20 rounded border p-2 flex items-end justify-between text-xs bg-gradient-to-r from-indigo-500/20 to-cyan-500/20"><span>4K Asset Preview</span><button type="button" onClick={handleAction}>Next →</button></div>`,
    // 14: Command Action Sheet
    `<div className="space-y-1 text-xs"><div className="p-1.5 border rounded flex justify-between"><span>Purge edge CDN cache</span><span>↵</span></div></div>`,
    // 15: Inline Rename Popover
    `<div className="flex items-center justify-between text-xs"><span>Inline Resource Rename</span><span className="font-mono">.tsx</span></div>`,
  ],
  marketing: [
    // 0: SaaS Split Hero Section
    `<div className="grid grid-cols-1 @sm:grid-cols-2 gap-3 items-center"><div className="space-y-1"><h4 className="text-sm font-bold">Ship 2,000+ Adaptive UI Primitives</h4></div><div className="p-2 border rounded font-mono text-xs">1.8 kB gzip • WCAG AAA</div></div>`,
    // 1: 3-Column Feature Grid
    `<div className="grid grid-cols-3 gap-2 text-xs"><div className="p-2 border rounded">Container Queries</div><div className="p-2 border rounded">6 Accent Palettes</div><div className="p-2 border rounded">Zero Runtime CSS</div></div>`,
    // 2: Bento Product Showcase
    `<div className="grid grid-cols-3 gap-2 text-xs"><div className="col-span-2 p-2 border rounded">Real-Time Edge Telemetry (99.99%)</div><div className="p-2 border rounded font-mono">\${count * 12} RPS</div></div>`,
    // 3: Trusted Logo Cloud
    `<div className="grid grid-cols-3 @sm:grid-cols-6 gap-1.5 text-[10px] font-mono text-center"><span className="p-1 border rounded">VERCEL</span><span className="p-1 border rounded">STRIPE</span><span className="p-1 border rounded">LINEAR</span><span className="p-1 border rounded">RAYCAST</span><span className="p-1 border rounded">SUPABASE</span><span className="p-1 border rounded">FIGMA</span></div>`,
    // 4: Interactive FAQ Accordion
    `<div className="p-2 border rounded text-xs"><button type="button" onClick={() => setOpen(!open)} className="w-full flex justify-between font-semibold"><span>Can I copy self-contained TSX or JSX?</span><span>{open ? '−' : '+'}</span></button></div>`,
    // 5: Gradient CTA Banner
    `<div className="p-3 border rounded bg-gradient-to-r from-indigo-500/15 to-cyan-500/15 flex items-center justify-between text-xs"><span className="font-bold">Unlock All 100 Component Batches</span></div>`,
    // 6: Newsletter Capture Box
    `<div className="flex items-center justify-between text-xs"><span>Weekly UI Architecture Digest</span><span className="font-mono">14.2k subscribers</span></div>`,
    // 7: Multi-Column Mega Footer
    `<div className="grid grid-cols-3 gap-2 text-xs"><div><strong>Product</strong><p>2,000 Components</p></div><div><strong>Developers</strong><p>TSX / JSX Export</p></div><div><strong>Status</strong><p className="text-emerald-400">● All Systems Go</p></div></div>`,
    // 8: Plan Comparison Section
    `<div className="grid grid-cols-2 gap-2 text-xs"><div className="p-2 border rounded">Starter • $19/mo</div><div className="p-2 border rounded font-bold">Enterprise • $79/mo</div></div>`,
    // 9: Founder Quote Spotlight
    `<blockquote className="p-2 border-l-4 text-xs italic">"NvAULT cut our frontend prototyping cycle from 3 weeks to 40 minutes."</blockquote>`,
    // 10: Stats Counter Banner
    `<div className="grid grid-cols-3 gap-2 text-center text-xs"><div className="p-2 border rounded"><strong>2,000</strong><p>Components</p></div><div className="p-2 border rounded"><strong>100</strong><p>Batches</p></div><div className="p-2 border rounded"><strong>120Hz</strong><p>Motion</p></div></div>`,
    // 11: Video Demo Showcase
    `<div className="p-2.5 border rounded flex items-center justify-between text-xs"><span>4K Interactive Engine Walkthrough (02:14)</span><span className="font-mono">● LIVE</span></div>`,
    // 12: Integration Ecosystem Ring
    `<div className="flex flex-wrap gap-1.5 text-[10px] font-mono"><span className="px-2 py-0.5 border rounded-full">React 19</span><span className="px-2 py-0.5 border rounded-full">Tailwind v4</span><span className="px-2 py-0.5 border rounded-full">Vite 6</span><span className="px-2 py-0.5 border rounded-full">TypeScript</span></div>`,
    // 13: Customer Story Carousel
    `<div className="flex items-center justify-between text-xs"><span>Raycast Case Study: 3.4× faster UI delivery</span></div>`,
    // 14: Launch Countdown Hero
    `<div className="flex items-center justify-between text-xs"><span>Next Batch Release Countdown</span><span className="font-mono font-bold">04d : 18h : 32m</span></div>`,
    // 15: Interactive ROI Calculator
    `<div className="flex items-center justify-between text-xs"><span>Engineering Team ROI Estimator</span><span className="font-mono font-bold">Saves $\${(count * 1450).toLocaleString()}/yr</span></div>`,
    // 16: Developer CLI Hero
    `<div className="p-2 rounded bg-zinc-950 text-zinc-100 font-mono text-xs flex justify-between"><span>npx nvault@latest add component</span></div>`,
    // 17: Open-Source GitHub Banner
    `<div className="flex items-center justify-between text-xs"><span className="font-mono">nvault-org / ui-engine</span><span className="font-mono">★ 12.8k</span></div>`,
    // 18: Case Study Metric Strip
    `<div className="flex items-center justify-between text-xs"><span>Conversion Lift After NvAULT Migration</span><span className="font-mono font-bold text-emerald-400">+48% CR</span></div>`,
    // 19: Sticky Announcement Bar
    `<div className="px-3 py-1.5 border rounded-full flex items-center justify-between text-xs"><span>✨ New Handcrafted Component Batch Live</span></div>`,
  ],
  auth: [
    // 0: Passkey & OAuth Login
    `<div className="space-y-1.5 text-xs"><div className="font-semibold">Hardware FIDO2 Passkey & OAuth</div><div className="grid grid-cols-2 gap-1.5"><span className="p-1.5 border rounded text-center">GitHub SSO</span><span className="p-1.5 border rounded text-center">Google Workspace</span></div></div>`,
    // 1: Split Screen Sign-Up
    `<div className="grid grid-cols-1 @sm:grid-cols-2 gap-2 text-xs"><div>Create Free Sandbox Workspace</div><div className="p-2 border rounded">✓ 2,000 UI primitives included</div></div>`,
    // 2: 2FA Authenticator Prompt
    `<div className="space-y-1.5 text-xs"><div className="flex justify-between"><span>6-Digit TOTP Authenticator</span><span className="font-mono">00:24s</span></div></div>`,
    // 3: Magic Link Sent View
    `<div className="flex items-center justify-between text-xs"><span>Check your inbox for a passwordless Magic Link</span><span className="font-mono">Valid 15m</span></div>`,
    // 4: Workspace Organization Picker
    `<div className="space-y-1 text-xs"><div className="p-2 border rounded flex justify-between"><span>Rakkora Core Studio (28 seats)</span><span className="font-mono">Active ●</span></div></div>`,
    // 5: Onboarding Progress Checklist
    `<div className="space-y-1 text-xs"><div className="flex justify-between font-semibold"><span>Workspace Onboarding Checklist</span><span>67%</span></div></div>`,
    // 6: Role & Permission Selector
    `<div className="grid grid-cols-3 gap-1.5 text-[10px] font-semibold text-center"><span className="p-1.5 border rounded">Owner (RBAC)</span><span className="p-1.5 border rounded">Maintainer</span><span className="p-1.5 border rounded">Auditor</span></div>`,
    // 7: Invite Team Members Modal
    `<div className="flex items-center justify-between text-xs"><span>Invite Collaborators to Workspace</span><span className="font-mono">\${count} seats left</span></div>`,
    // 8: Session Device Manager
    `<div className="p-2 border rounded flex items-center justify-between text-xs"><span>MacBook Pro M4 • Chrome 132 (Colombo)</span><span className="text-emerald-400 font-mono">Active</span></div>`,
    // 9: API Token Generator Card
    `<div className="flex items-center justify-between text-xs font-mono"><span>nv_live_••••••••••••9f8a</span><span>read:vault • write:deploy</span></div>`,
    // 10: Password Reset Flow
    `<div className="space-y-1.5 text-xs"><div className="flex justify-between"><span>Master Passphrase Entropy</span><span className="font-mono">Level 4/4</span></div></div>`,
    // 11: SSO Domain Discovery
    `<div className="flex items-center justify-between text-xs"><span>SAML 2.0 / OIDC Enterprise Domain Discovery</span><span className="font-mono">Okta • Azure AD</span></div>`,
  ]
};

export function generateGroupCCode(
  component: VaultComponent,
  settings: PlaygroundSettings,
  format: 'tsx' | 'jsx'
): string {
  const tc = resolveThemeClasses(component, settings);
  const vMod = getVariantLayoutModifiers(component.variantIndex, tc);
  const isTS = format === 'tsx';
  const funcName = `Nv${component.codeId.replace('-', '')}_${component.archetype.replace(/[^a-zA-Z0-9]/g, '')}`;
  const propsType = isTS ? `{ className = '' }: { className?: string }` : `{ className = '' }`;
  const catBodies = ARCHETYPE_JSX_BODIES[component.category] || ARCHETYPE_JSX_BODIES.overlays;
  const archetypeSnippet = catBodies[component.archetypeIndex % catBodies.length] || catBodies[0];

  return `import React, { useState } from 'react';
import { Sparkles, Check, Copy, ArrowRight, ShieldCheck, Layers } from 'lucide-react';

/**
 * NvAULT Component ${component.codeId}: ${component.name}
 * Category: ${component.categoryName} | Archetype #${component.archetypeIndex + 1} | Variant: ${component.variant.badge}
 * Active Playground Tokens:
 * - Theme: ${settings.theme} | Accent: ${settings.accent} | Radius: ${settings.radius} | Density: ${settings.density}
 */
export function ${funcName}(${propsType}) {
  const [open, setOpen] = useState${isTS ? '<boolean>' : ''}(true);
  const [count, setCount] = useState${isTS ? '<number>' : ''}(${12 + component.variantIndex * 3});
  const [inputVal, setInputVal] = useState${isTS ? '<string>' : ''}('');
  const [copied, setCopied] = useState${isTS ? '<boolean>' : ''}(false);

  const handleAction = () => {
    setCount((c) => c + 1);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-xl ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-3 transition-all">
        <div className="${vMod.accentBar}" />

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-mono font-semibold border ${tc.accentSoft} ${vMod.pill}">
              ${component.codeId} • ${component.variant.badge}
            </span>
            <span className="text-[10px] ${tc.textMuted}">${vMod.tag}</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="text-[11px] font-medium ${tc.accentText} cursor-pointer"
          >
            {open ? 'Collapse' : 'Expand'}
          </button>
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-semibold ${tc.textPrimary}">
            ${component.name}
          </h3>
          <p className="text-xs ${tc.textSecondary}">
            ${component.description}
          </p>
        </div>

        <div className="p-2.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} ${tc.textPrimary}">
          ${archetypeSnippet}
        </div>

        {open && (
          <div className="p-3 border ${tc.surfaceSubtle} ${tc.buttonRadius} flex flex-col @sm:flex-row @sm:items-center justify-between gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Interactive ${component.archetype.toLowerCase()} input..."
              className="flex-1 px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAction}
              className="px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{copied ? 'Executed' : \`Trigger (\${count})\`}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
`;
}
