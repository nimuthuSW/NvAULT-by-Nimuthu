import React, { useState } from 'react';
import {
  Sparkles, Check, Copy, ArrowRight, ShieldCheck, Star, Play, Pause,
  RefreshCw, Zap, TrendingUp, AlertCircle, Layers, CheckCircle2, Globe,
  Cpu, KeyRound, CreditCard, Calendar, Folder, FileCode, GitCommit,
  ChevronRight, ChevronDown, Terminal, Download, Lock, Unlock, Users,
  MapPin, Ticket, Volume2, Award, Rocket, Eye, EyeOff, Activity,
  Database, Table, Filter, ArrowUpDown, Tag, HardDrive, BarChart3
} from 'lucide-react';
import { PlaygroundSettings, VaultComponent } from '../data/registry';
import { resolveThemeClasses, ThemeClasses } from '../utils/themeEngine';

// Variant helper for unique visual shells and badge treatments per variantIndex (0..9)
function getVariantDecoration(comp: VaultComponent, tc: ThemeClasses) {
  const tone = comp.variant.styleTone;
  const vIdx = comp.variantIndex;
  const accentBar =
    tone === 'gradient'
      ? 'bg-gradient-to-r from-indigo-500/20 via-violet-500/15 to-cyan-500/20 border-indigo-500/30'
      : tone === 'neon'
      ? `ring-1 ${tc.accentRing} shadow-[0_0_18px_-4px_rgba(99,102,241,0.45)]`
      : tone === 'brutalist'
      ? 'border-2 border-current font-mono tracking-tight'
      : tone === 'split'
      ? `border-l-4 ${tc.accentBorder} pl-2.5`
      : tone === 'glass'
      ? 'backdrop-blur-md bg-white/[0.03]'
      : '';

  const tagStyle =
    vIdx % 3 === 0
      ? `${tc.accentSoft} border`
      : vIdx % 3 === 1
      ? `${tc.surfaceSubtle} border ${tc.textSecondary}`
      : `${tc.accentBg} text-white`;

  return { accentBar, tagStyle, tone, vIdx };
}

export const GroupBRenderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const { accentBar, tagStyle, vIdx } = getVariantDecoration(component, tc);
  const aIdx = component.archetypeIndex;

  // Shared interactive states for genuine user manipulation across all 56 archetypes
  const [active, setActive] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number>(vIdx % 3);
  const [expanded, setExpanded] = useState<boolean>(vIdx % 2 === 0);
  const [sliderVal, setSliderVal] = useState<number>(58 + ((vIdx * 4) % 35));
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({ 0: true, 1: vIdx % 2 === 0, 2: false });

  const triggerCopy = (text?: string) => {
    if (text && typeof navigator !== 'undefined') {
      navigator.clipboard?.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const toggleCheck = (i: number) => {
    setCheckedMap((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  // ============================================================================
  // CATEGORY 1: CARDS (20 Archetypes, archetypeIndex 0..19)
  // ============================================================================
  if (component.category === 'cards') {
    switch (aIdx) {
      // 0: Bento Feature Cell
      case 0: {
        const metrics = ['99.98% SLA', '2.4ms Edge', 'Zero-Config', 'SOC2 Type II'];
        return (
          <div className={`w-full space-y-2.5 ${accentBar} ${tc.buttonRadius} p-1`}>
            <div className="flex items-center justify-between">
              <span className={`px-2 py-0.5 text-[10px] font-mono ${tagStyle} ${tc.buttonRadius}`}>
                {component.codeId} • {component.variant.badge}
              </span>
              <Sparkles className={`w-4 h-4 ${tc.accentText}`} />
            </div>
            <div>
              <h4 className={`text-xs font-bold ${tc.textPrimary}`}>
                Global Edge Mesh — {component.variant.label}
              </h4>
              <p className={`text-[11px] ${tc.textSecondary} line-clamp-1`}>
                Multi-region state replication with sub-3ms cold starts.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {metrics.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`px-2 py-1.5 text-[10px] font-medium border text-left transition cursor-pointer ${tc.buttonRadius} ${
                    selectedIdx === i ? `${tc.accentSoft} ${tc.accentBorder}` : `${tc.surfaceSubtle} ${tc.textSecondary}`
                  }`}
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5" />
                  {m}
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 1: SaaS Tier Pricing Card
      case 1: {
        const annual = active;
        const basePrice = 29 + vIdx * 10;
        const price = annual ? Math.round(basePrice * 0.8) : basePrice;
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider ${tc.accentText}`}>
                  {component.variant.label} Plan
                </span>
                <div className="flex items-baseline gap-1">
                  <span className={`text-lg font-extrabold font-mono ${tc.textPrimary}`}>${price}</span>
                  <span className={`text-[10px] ${tc.textMuted}`}>/seat/mo</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2 py-1 text-[10px] font-medium border ${tc.buttonRadius} ${
                  annual ? tc.accentSoft : tc.surfaceSubtle
                } cursor-pointer`}
              >
                {annual ? 'Annual (-20%)' : 'Monthly'}
              </button>
            </div>
            <div className={`grid grid-cols-2 gap-1 text-[10px] ${tc.textSecondary}`}>
              <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-400" /> {10 + vIdx * 5}GB NVMe</span>
              <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-400" /> SSO & SAML</span>
              <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-400" /> Custom Domains</span>
              <span className="flex items-center gap-1"><Check className="w-3 h-3 text-emerald-400" /> 24/7 Priority</span>
            </div>
            <button
              type="button"
              onClick={() => triggerCopy(component.codeId)}
              className={`w-full py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} cursor-pointer transition`}
            >
              {copied ? 'Provisioning Trial ✓' : `Deploy ${component.variant.badge} Tier`}
            </button>
          </div>
        );
      }

      // 2: Developer Profile Card
      case 2: {
        const handles = ['@elena_rust', '@kai_wasm', '@sipsara_ui', '@mira_kernel', '@devon_gpu'];
        const handle = handles[vIdx % handles.length];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 ${tc.buttonRadius} ${tc.accentBg} text-white flex items-center justify-center font-mono text-xs font-bold`}>
                  {handle.slice(1, 3).toUpperCase()}
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${tc.textPrimary} flex items-center gap-1`}>
                    <span>{handle}</span>
                    <ShieldCheck className={`w-3.5 h-3.5 ${tc.accentText}`} />
                  </h4>
                  <p className={`text-[10px] font-mono ${tc.textMuted}`}>Staff Systems Architect • L{6 + (vIdx % 3)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2.5 py-1 text-[10px] font-semibold ${tc.buttonRadius} cursor-pointer transition ${
                  active ? `border ${tc.surfaceSubtle} ${tc.textPrimary}` : `${tc.accentBg} text-white`
                }`}
              >
                {active ? 'Following ✓' : '+ Follow'}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className={`p-1.5 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <div className={`text-xs font-bold font-mono ${tc.textPrimary}`}>{142 + vIdx * 11}</div>
                <div className={`text-[9px] ${tc.textMuted}`}>PRs Merged</div>
              </div>
              <div className={`p-1.5 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <div className={`text-xs font-bold font-mono ${tc.accentText}`}>{2.4 + vIdx * 0.3}k</div>
                <div className={`text-[9px] ${tc.textMuted}`}>Stars</div>
              </div>
              <div className={`p-1.5 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <div className={`text-xs font-bold font-mono text-emerald-400`}>99.{vIdx}%</div>
                <div className={`text-[9px] ${tc.textMuted}`}>Review Score</div>
              </div>
            </div>
          </div>
        );
      }

      // 3: Article Preview Card
      case 3: {
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between text-[10px]">
              <span className={`px-2 py-0.5 font-mono ${tagStyle} ${tc.buttonRadius}`}>
                ARCHITECTURE • {4 + vIdx} MIN READ
              </span>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`font-medium cursor-pointer ${active ? tc.accentText : tc.textMuted}`}
              >
                {active ? '★ Bookmarked' : '☆ Save'}
              </button>
            </div>
            <h4 className={`text-xs font-bold ${tc.textPrimary}`}>
              Zero-Copy Deserialization in {component.variant.label} Pipelines
            </h4>
            <p className={`text-[11px] ${tc.textSecondary} line-clamp-2`}>
              How we reduced P99 tail latency by 64% using memory-mapped buffers and predictive prefetching.
            </p>
            <div className="flex items-center justify-between pt-1 text-[10px]">
              <span className={tc.textMuted}>By Core Runtime Team</span>
              <span className={`inline-flex items-center gap-1 font-semibold ${tc.accentText}`}>
                Read Spec <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        );
      }

      // 4: Customer Testimonial Card
      case 4: {
        const quotes = [
          'Cut our frontend bundle assembly time from 42s to under 1.8s.',
          'The glassmorphism tokens and dark-mode contrast ratios are unmatched.',
          'Migrated 140 microservices dashboards in a single sprint.'
        ];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>Verified Enterprise</span>
            </div>
            <p className={`text-xs italic ${tc.textPrimary}`}>
              “{quotes[selectedIdx % quotes.length]}”
            </p>
            <div className="flex items-center justify-between pt-1">
              <div>
                <div className={`text-[11px] font-semibold ${tc.textPrimary}`}>VP of Engineering, Chronos AI</div>
                <div className={`text-[10px] ${tc.textMuted}`}>Variant: {component.variant.label}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx((selectedIdx + 1) % quotes.length)}
                className={`px-2 py-1 text-[10px] border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                Next Quote →
              </button>
            </div>
          </div>
        );
      }

      // 5: Remote Job Listing Card
      case 5: {
        const roles = ['Principal UI Systems Engineer', 'Staff Distributed Rust Eng', 'Design Systems Lead'];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className={`text-[10px] font-mono ${tc.accentText}`}>REMOTE • UTC-5 to UTC+2</span>
                <h4 className={`text-xs font-bold ${tc.textPrimary}`}>{roles[vIdx % roles.length]}</h4>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-mono font-semibold ${tc.accentSoft} border ${tc.buttonRadius}`}>
                ${190 + vIdx * 10}k–${240 + vIdx * 10}k
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {['TypeScript', 'React 19', 'WebGL', 'Tailwind v4'].map((t) => (
                <span key={t} className={`px-1.5 py-0.5 text-[9px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className={`text-[10px] ${tc.textMuted}`}>{12 + vIdx} applicants today</span>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-3 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                {active ? 'Application Sent ✓' : '1-Click Apply'}
              </button>
            </div>
          </div>
        );
      }

      // 6: Live Event Ticket Card
      case 6: {
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between border-b border-dashed border-zinc-700/60 pb-2">
              <div className="flex items-center gap-2">
                <Ticket className={`w-4 h-4 ${tc.accentText}`} />
                <div>
                  <h4 className={`text-xs font-bold ${tc.textPrimary}`}>NvAULT Summit 2026 • VIP Pass</h4>
                  <p className={`text-[10px] ${tc.textMuted}`}>San Francisco & Live Hologram Stream</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-mono ${tagStyle} ${tc.buttonRadius}`}>
                SEAT A-{10 + vIdx}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <div className="font-mono">
                <span className={tc.textMuted}>GATE: </span>
                <span className={tc.textPrimary}>0{vIdx + 1}</span>
                <span className={`ml-2 ${tc.textMuted}`}>DATE: </span>
                <span className={tc.textPrimary}>NOV 1{vIdx}, 18:00</span>
              </div>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2.5 py-1 text-[10px] font-semibold ${tc.buttonRadius} cursor-pointer ${
                  active ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : `${tc.accentBg} text-white`
                }`}
              >
                {active ? 'QR Checked-In ✓' : 'Reveal Pass QR'}
              </button>
            </div>
          </div>
        );
      }

      // 7: KPI Metric Summary Card
      case 7: {
        const periods = ['24H', '7D', '30D'];
        const vals = ['$148,920', '$892,400', '$3,410,800'];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-medium ${tc.textSecondary}`}>Net Recurring Revenue</span>
              <div className="flex gap-1">
                {periods.map((p, i) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setSelectedIdx(i)}
                    className={`px-1.5 py-0.5 text-[9px] font-mono border ${tc.buttonRadius} cursor-pointer ${
                      selectedIdx % 3 === i ? tc.accentSoft : tc.surfaceSubtle
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className={`text-lg font-extrabold font-mono ${tc.textPrimary}`}>
                {vals[selectedIdx % 3]}
              </span>
              <span className="text-[11px] font-mono font-semibold text-emerald-400 flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5" /> +{18.4 + vIdx * 1.2}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className={`h-full ${tc.accentBg} transition-all`} style={{ width: `${65 + (selectedIdx % 3) * 12}%` }} />
            </div>
          </div>
        );
      }

      // 8: Interactive Audio/Video Card
      case 8: {
        const bars = [35, 70, 55, 90, 60, 80, 45, 95, 75, 50, 85, 65, 40, 88, 72, 54];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive(!active)}
                  className={`w-8 h-8 flex items-center justify-center text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
                >
                  {active ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <div>
                  <h4 className={`text-xs font-bold ${tc.textPrimary}`}>Spatial Synth Stem #{vIdx + 1}</h4>
                  <p className={`text-[10px] font-mono ${tc.textMuted}`}>{active ? 'Playing • 48kHz Lossless' : 'Paused • 02:14 / 03:45'}</p>
                </div>
              </div>
              <Volume2 className={`w-4 h-4 ${active ? tc.accentText : tc.textMuted}`} />
            </div>
            <div className="flex items-end gap-1 h-8 px-1">
              {bars.map((h, i) => (
                <div
                  key={i}
                  onClick={() => setSliderVal(Math.round(((i + 1) / bars.length) * 100))}
                  style={{ height: `${active ? ((h + i * 7) % 90) + 10 : h}%` }}
                  className={`flex-1 rounded-sm cursor-pointer transition-all ${
                    (i / bars.length) * 100 <= sliderVal ? tc.accentBg : 'bg-zinc-700/50'
                  }`}
                />
              ))}
            </div>
          </div>
        );
      }

      // 9: Project Milestone Card
      case 9: {
        const tasks = ['Schema Migration v4', 'Zero-Downtime Cutover', 'Edge Cache Warmup'];
        const doneCount = Object.values(checkedMap).filter(Boolean).length;
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div>
                <h4 className={`text-xs font-bold ${tc.textPrimary}`}>Q4 Core Engine Rollout</h4>
                <p className={`text-[10px] ${tc.textMuted}`}>{doneCount}/3 Milestones Verified</p>
              </div>
              <span className={`px-2 py-0.5 text-[10px] font-mono ${tagStyle} ${tc.buttonRadius}`}>
                {Math.round((doneCount / 3) * 100)}%
              </span>
            </div>
            <div className="space-y-1">
              {tasks.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleCheck(i)}
                  className={`w-full flex items-center justify-between px-2.5 py-1 text-[11px] border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
                >
                  <span className={checkedMap[i] ? `line-through ${tc.textMuted}` : tc.textPrimary}>{t}</span>
                  <span className={`text-[10px] font-mono ${checkedMap[i] ? 'text-emerald-400' : tc.textMuted}`}>
                    {checkedMap[i] ? 'DONE ✓' : 'PENDING'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 10: Integration App Card
      case 10: {
        const apps = ['Linear Sync', 'GitHub Actions Mesh', 'Datadog APM Stream', 'Stripe Billing Webhook', 'Vercel Edge Config'];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 flex items-center justify-center border ${tc.accentSoft} ${tc.buttonRadius}`}>
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${tc.textPrimary}`}>{apps[vIdx % apps.length]}</h4>
                  <p className={`text-[10px] ${tc.textMuted}`}>OAuth 2.1 + Bi-directional Webhooks</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2.5 py-1 text-[10px] font-semibold ${tc.buttonRadius} cursor-pointer ${
                  active ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : `${tc.accentBg} text-white`
                }`}
              >
                {active ? 'Connected' : 'Connect'}
              </button>
            </div>
            <div className={`flex items-center justify-between text-[10px] px-2.5 py-1 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <span className={tc.textSecondary}>Last webhook delivery: 12ms ago</span>
              <span className="font-mono text-emerald-400">200 OK</span>
            </div>
          </div>
        );
      }

      // 11: Changelog Release Card
      case 11: {
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Rocket className={`w-3.5 h-3.5 ${tc.accentText}`} />
                <span className={`text-xs font-bold font-mono ${tc.textPrimary}`}>v4.{vIdx}.0-rc.2</span>
              </div>
              <span className={`px-2 py-0.5 text-[9px] font-mono ${tagStyle} ${tc.buttonRadius}`}>
                LATEST RELEASE
              </span>
            </div>
            <ul className={`text-[11px] space-y-1 ${tc.textSecondary}`}>
              <li>• Added hardware-accelerated SVG chart canvas engine</li>
              <li>• Reduced hydration footprint by {18 + vIdx * 2}% on mobile</li>
            </ul>
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className={`text-[10px] font-semibold ${tc.accentText} cursor-pointer`}
              >
                {expanded ? 'Hide Breaking Notes ▲' : 'View Breaking Notes ▼'}
              </button>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>SHA: 8f92a{vIdx}c</span>
            </div>
          </div>
        );
      }

      // 12: Team Member Bio Card
      case 12: {
        const statuses = ['🟢 Available for Pairing', '🟣 In Deep Focus', '🟡 Reviewing RFCs'];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className={`w-4 h-4 ${tc.accentText}`} />
                <div>
                  <h4 className={`text-xs font-bold ${tc.textPrimary}`}>Aria Vance • Design Systems</h4>
                  <p className={`text-[10px] ${tc.textMuted}`}>Tokyo Office (JST) • Core Maintainer</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx((selectedIdx + 1) % statuses.length)}
                className={`px-2 py-0.5 text-[10px] border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                {statuses[selectedIdx % statuses.length]}
              </button>
            </div>
            <div className="flex gap-1.5">
              {['Accessibility', 'Motion Tokens', 'Figma Plugin API'].map((skill) => (
                <span key={skill} className={`px-2 py-0.5 text-[10px] border ${tc.surfaceSubtle} ${tc.buttonRadius} ${tc.textSecondary}`}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        );
      }

      // 13: Digital Asset Vault Card
      case 13: {
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <KeyRound className={`w-3.5 h-3.5 ${tc.accentText}`} />
                <span className={`text-xs font-bold ${tc.textPrimary}`}>Cold Multisig Vault #{vIdx + 1}</span>
              </div>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`p-1 border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
                title="Toggle Balance Privacy"
              >
                {active ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="flex items-baseline justify-between">
              <span className={`text-base font-extrabold font-mono ${tc.textPrimary}`}>
                {active ? '••••••••••••' : `${42.8 + vIdx * 3.5} ETH`}
              </span>
              <span className="text-[10px] font-mono text-emerald-400">3-of-5 Hardware Signers</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className={`font-mono ${tc.textMuted}`}>0x71C...9A2{vIdx}</span>
              <button
                type="button"
                onClick={() => triggerCopy(`0x71C9A2${vIdx}`)}
                className={`px-2 py-0.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                {copied ? 'Copied Address ✓' : 'Copy Address'}
              </button>
            </div>
          </div>
        );
      }

      // 14: Collapsible Accordion Card
      case 14: {
        const items = [
          { q: 'How does container query isolation work?', a: 'Every NvAULT card uses @container boundaries for fluid sub-420px stacking.' },
          { q: 'Are theme tokens zero-runtime CSS?', a: 'Yes, pre-mapped Tailwind utility classes avoid runtime style recalculation.' }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            {items.map((it, i) => {
              const isOpen = selectedIdx % 2 === i;
              return (
                <div key={it.q} className={`border ${tc.surfaceSubtle} ${tc.buttonRadius} overflow-hidden`}>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(i)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-left text-xs font-semibold cursor-pointer"
                  >
                    <span className={tc.textPrimary}>{it.q}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className={`px-2.5 pb-2 text-[11px] ${tc.textSecondary} border-t ${tc.surfaceSubtle} pt-1.5`}>
                      {it.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      }

      // 15: Tour Package Media Card
      case 15: {
        const dests = ['Kyoto Bamboo Sanctuary', 'Reykjavik Aurora Dome', 'Dolomites Alpine Traverse'];
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center gap-1 text-[10px] font-mono ${tc.accentText}`}>
                <MapPin className="w-3 h-3" /> {dests[vIdx % dests.length]}
              </span>
              <span className="text-[11px] font-mono font-bold text-amber-400">★ 4.9{vIdx % 9}</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className={`text-xs font-bold ${tc.textPrimary}`}>{5 + (vIdx % 4)} Days All-Inclusive Expedition</h4>
                <p className={`text-[10px] ${tc.textMuted}`}>Private helicopter transfer & local guide</p>
              </div>
              <div className="text-right">
                <div className={`text-sm font-extrabold font-mono ${tc.textPrimary}`}>${1450 + vIdx * 120}</div>
                <div className={`text-[9px] ${tc.textMuted}`}>per traveler</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActive(!active)}
              className={`w-full py-1.5 text-[11px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {active ? 'Dates Held (24h Lock) ✓' : 'Check Availability'}
            </button>
          </div>
        );
      }

      // 16: Hover Reveal Case Card
      case 16: {
        return (
          <div
            onMouseEnter={() => setActive(true)}
            onMouseLeave={() => setActive(false)}
            onClick={() => setActive(!active)}
            className={`w-full space-y-2 cursor-pointer transition-all ${accentBar}`}
          >
            <div className="flex items-center justify-between">
              <span className={`px-2 py-0.5 text-[10px] font-mono ${tagStyle} ${tc.buttonRadius}`}>
                CASE STUDY #{vIdx + 101}
              </span>
              <span className={`text-[10px] font-mono ${tc.accentText}`}>
                {active ? 'Interactive Reveal Active' : 'Hover / Tap to Inspect'}
              </span>
            </div>
            <h4 className={`text-xs font-bold ${tc.textPrimary}`}>
               Fintech Ledger Modernization — 4.2M TPS
            </h4>
            {active ? (
              <div className={`p-2 border ${tc.accentSoft} ${tc.buttonRadius} text-[11px] flex items-center justify-between`}>
                <span>Latency dropped 78% • Savings: $1.2M/yr</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            ) : (
              <p className={`text-[11px] ${tc.textSecondary}`}>
                Replaced legacy batch settlement with streaming deterministic state machines.
              </p>
            )}
          </div>
        );
      }

      // 17: Split Comparison Card
      case 17: {
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold ${tc.textPrimary}`}>Legacy Bundle vs NvAULT Engine</span>
              <span className={`font-mono text-[10px] ${tc.accentText}`}>Split Ratio: {sliderVal}%</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <div className={`text-[10px] font-mono ${tc.textMuted}`}>LEGACY DOM</div>
                <div className="text-xs font-bold text-rose-400">412 KB Gzipped</div>
                <div className={`text-[10px] ${tc.textMuted}`}>TTI: 2.8s</div>
              </div>
              <div className={`p-2 border ${tc.accentSoft} ${tc.buttonRadius}`}>
                <div className="text-[10px] font-mono">NVAULT {component.variant.badge.toUpperCase()}</div>
                <div className="text-xs font-bold text-emerald-400">18.4 KB Gzipped</div>
                <div className="text-[10px]">TTI: 0.14s</div>
              </div>
            </div>
            <input
              type="range"
              min={10}
              max={90}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer h-1"
            />
          </div>
        );
      }

      // 18: Downloadable Resource Card
      case 18: {
        return (
          <div className={`w-full space-y-2.5 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`p-2 border ${tc.accentSoft} ${tc.buttonRadius}`}>
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${tc.textPrimary}`}>Design_Tokens_2026_v{vIdx + 1}.fig</h4>
                  <p className={`text-[10px] font-mono ${tc.textMuted}`}>48.2 MB • SHA-256 Verified</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2.5 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                {active ? 'Downloaded ✓' : 'Download'}
              </button>
            </div>
            {active && (
              <div className="flex items-center justify-between text-[10px] text-emerald-400 font-mono">
                <span>✓ Integrity checksum matched</span>
                <span>100% (48.2 MB/s)</span>
              </div>
            )}
          </div>
        );
      }

      // 19: Status Incident Card
      case 19:
      default: {
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <AlertCircle className="w-3.5 h-3.5" />
                {active ? 'Resolved: US-East API Gateway' : 'Investigating Elevated P99 Latency'}
              </span>
              <span className={`px-2 py-0.5 text-[9px] font-mono ${tagStyle} ${tc.buttonRadius}`}>
                {active ? 'OPERATIONAL' : 'DEGRADED'}
              </span>
            </div>
            <p className={`text-[11px] ${tc.textSecondary}`}>
              {active
                ? 'Traffic automatically rerouted to eu-central-1 edge PoPs with zero packet loss.'
                : 'Automated failover initiated across 14 edge nodes. Next update in 120s.'}
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>Incident #INC-90{vIdx}</span>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2 py-0.5 text-[10px] border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                {active ? 'Re-open Incident' : 'Simulate Failover Fix'}
              </button>
            </div>
          </div>
        );
      }
    }
  }

  // ============================================================================
  // CATEGORY 2: DATA-DISPLAY (20 Archetypes, archetypeIndex 0..19)
  // ============================================================================
  if (component.category === 'data-display') {
    switch (aIdx) {
      // 0: Sortable Enterprise Table
      case 0: {
        const rows = [
          { id: 'NODE-01', region: 'us-east-1', latency: 11 + vIdx, status: 'Healthy' },
          { id: 'NODE-02', region: 'eu-west-1', latency: 24 + vIdx, status: 'Healthy' },
          { id: 'NODE-03', region: 'ap-northeast', latency: 18 + vIdx, status: 'Syncing' }
        ].sort((a, b) => (sortAsc ? a.latency - b.latency : b.latency - a.latency));
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center justify-between text-[11px]">
              <span className={`font-bold ${tc.textPrimary}`}>Cluster Nodes ({component.variant.badge})</span>
              <button
                type="button"
                onClick={() => setSortAsc(!sortAsc)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                <ArrowUpDown className="w-3 h-3" /> Latency {sortAsc ? '↑' : '↓'}
              </button>
            </div>
            <div className={`border ${tc.surfaceSubtle} ${tc.buttonRadius} overflow-hidden text-[11px]`}>
              {rows.map((r, i) => (
                <div
                  key={r.id}
                  onClick={() => setSelectedIdx(i)}
                  className={`flex items-center justify-between px-2.5 py-1.5 cursor-pointer border-b last:border-b-0 ${tc.surfaceSubtle} ${
                    selectedIdx === i ? tc.accentSoft : ''
                  }`}
                >
                  <span className={`font-mono font-semibold ${tc.textPrimary}`}>{r.id}</span>
                  <span className={`font-mono text-[10px] ${tc.textMuted}`}>{r.region}</span>
                  <span className={`font-mono ${tc.accentText}`}>{r.latency}ms</span>
                  <span className="text-[10px] text-emerald-400">● {r.status}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }

      // 1: Kanban Task Column
      case 1: {
        const cards = [
          { code: `NV-${430 + vIdx}`, title: 'Implement WebGPU Sparkline Shader', tag: 'P0' },
          { code: `NV-${440 + vIdx}`, title: 'Audit WAI-ARIA Grid Keyboard Focus', tag: 'A11Y' }
        ];
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold flex items-center gap-1.5 ${tc.textPrimary}`}>
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                In Progress ({active ? 3 : 2})
              </span>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2 py-0.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                {active ? '− Remove Card' : '+ Quick Task'}
              </button>
            </div>
            <div className="space-y-1.5">
              {cards.map((c, i) => (
                <div
                  key={c.code}
                  onClick={() => setSelectedIdx(i)}
                  className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius} flex items-center justify-between cursor-pointer`}
                >
                  <div>
                    <div className={`text-[10px] font-mono ${tc.textMuted}`}>{c.code}</div>
                    <div className={`text-[11px] font-semibold ${tc.textPrimary}`}>{c.title}</div>
                  </div>
                  <span className={`px-1.5 py-0.5 text-[9px] font-mono ${tagStyle} ${tc.buttonRadius}`}>{c.tag}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }

      // 2: Git Commit Timeline
      case 2: {
        const commits = [
          { sha: `9a4f2${vIdx}`, msg: 'feat(engine): add zero-alloc theme resolver', time: '4m ago' },
          { sha: `3c8e1${vIdx}`, msg: 'perf(charts): batch SVG path updates', time: '22m ago' },
          { sha: `7b1d0${vIdx}`, msg: 'fix(a11y): restore focus ring on Escape', time: '1h ago' }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            {commits.map((c, i) => (
              <div
                key={c.sha}
                onClick={() => setSelectedIdx(i)}
                className={`flex items-center justify-between px-2 py-1 border ${tc.buttonRadius} cursor-pointer ${
                  selectedIdx === i ? `${tc.accentSoft} ${tc.accentBorder}` : tc.surfaceSubtle
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <GitCommit className={`w-3.5 h-3.5 shrink-0 ${tc.accentText}`} />
                  <span className={`text-[11px] truncate ${tc.textPrimary}`}>{c.msg}</span>
                </div>
                <span className={`text-[10px] font-mono shrink-0 ml-2 ${tc.accentText}`}>{c.sha}</span>
              </div>
            ))}
          </div>
        );
      }

      // 3: Key-Value Description List
      case 3: {
        const pairs = [
          { k: 'Deployment ID', v: `dpl_9x82mK${vIdx}P` },
          { k: 'Runtime Target', v: 'Edge V8 Isolate (128MB)' },
          { k: 'TLS Cipher', v: 'TLS_AES_256_GCM_SHA384' }
        ];
        return (
          <div className={`w-full divide-y divide-zinc-800/60 border ${tc.surfaceSubtle} ${tc.buttonRadius} ${accentBar}`}>
            {pairs.map((p) => (
              <div key={p.k} className="flex items-center justify-between px-2.5 py-1.5 text-[11px]">
                <span className={tc.textMuted}>{p.k}</span>
                <button
                  type="button"
                  onClick={() => triggerCopy(p.v)}
                  className={`font-mono font-medium ${tc.textPrimary} hover:${tc.accentText} cursor-pointer`}
                >
                  {p.v}
                </button>
              </div>
            ))}
          </div>
        );
      }

      // 4: VS Code File Tree Explorer
      case 4: {
        const files = ['GroupB_CardsDataCharts.tsx', 'themeEngine.ts', 'registry.ts'];
        return (
          <div className={`w-full space-y-1 font-mono text-[11px] ${accentBar}`}>
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className={`w-full flex items-center gap-1.5 px-2 py-1 text-left font-bold ${tc.textPrimary} cursor-pointer`}
            >
              {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              <Folder className={`w-3.5 h-3.5 ${tc.accentText}`} />
              <span>src/archetypes</span>
            </button>
            {expanded && (
              <div className="pl-5 space-y-1">
                {files.map((f, i) => (
                  <div
                    key={f}
                    onClick={() => setSelectedIdx(i)}
                    className={`flex items-center justify-between px-2 py-1 ${tc.buttonRadius} cursor-pointer ${
                      selectedIdx === i ? tc.accentSoft : tc.textSecondary
                    }`}
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <FileCode className="w-3.5 h-3.5 shrink-0" /> {f}
                    </span>
                    <span className="text-[9px] text-emerald-400">TS</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }

      // 5: Feature Comparison Matrix
      case 5: {
        const specs = [
          { feat: 'SSR Streaming', pro: true, ent: true },
          { feat: 'Custom RBAC Policies', pro: vIdx % 2 === 0, ent: true },
          { feat: 'Dedicated VPC Peering', pro: false, ent: true }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="grid grid-cols-3 text-[10px] font-mono px-2">
              <span className={tc.textMuted}>CAPABILITY</span>
              <span className={`text-center ${tc.textSecondary}`}>PRO</span>
              <span className={`text-right font-bold ${tc.accentText}`}>ENTERPRISE</span>
            </div>
            {specs.map((s) => (
              <div key={s.feat} className={`grid grid-cols-3 items-center px-2.5 py-1.5 text-[11px] border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <span className={`font-medium ${tc.textPrimary}`}>{s.feat}</span>
                <span className="text-center font-mono">{s.pro ? '✓' : '—'}</span>
                <span className="text-right font-mono text-emerald-400 font-bold">✓ Included</span>
              </div>
            ))}
          </div>
        );
      }

      // 6: Real-Time Audit Log
      case 6: {
        const logs = [
          { act: 'iam.role.assumed', actor: 'srv-ci-runner', ip: '10.24.0.12' },
          { act: 'vault.secret.rotated', actor: 'admin@nvault.dev', ip: '172.16.4.9' },
          { act: 'edge.waf.rule.updated', actor: 'system-auto', ip: '192.0.2.44' }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1.5 font-mono text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                AUDIT STREAM LIVE
              </span>
              <span className={`font-mono ${tc.textMuted}`}>{component.codeId}</span>
            </div>
            {logs.map((l) => (
              <div key={l.act} className={`flex items-center justify-between px-2.5 py-1 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <span className={tc.accentText}>{l.act}</span>
                <span className={tc.textSecondary}>{l.actor}</span>
                <span className={tc.textMuted}>{l.ip}</span>
              </div>
            ))}
          </div>
        );
      }

      // 7: Syntax Code Block
      case 7: {
        const snippet = `const vault = await createEdgeClient({ region: 'global', batch: ${component.batchNumber} });`;
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className={tc.textMuted}>edge-client.ts • TypeScript</span>
              <button
                type="button"
                onClick={() => triggerCopy(snippet)}
                className={`px-2 py-0.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
            <pre className={`p-2.5 text-[11px] font-mono bg-zinc-950 text-emerald-300 border border-zinc-800 ${tc.buttonRadius} overflow-x-auto`}>
              <code>{snippet}</code>
            </pre>
          </div>
        );
      }

      // 8: Interactive JSON Inspector
      case 8: {
        return (
          <div className={`w-full font-mono text-[11px] space-y-1 ${accentBar}`}>
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className={`flex items-center gap-1 ${tc.accentText} cursor-pointer font-bold`}
            >
              {expanded ? '▼' : '▶'} {`{ "component": "${component.codeId}", "variant": "${component.variant.id}" }`}
            </button>
            {expanded && (
              <div className={`pl-4 py-1.5 border-l-2 ${tc.accentBorder} space-y-0.5 text-[10px]`}>
                <div><span className="text-sky-400">"archetype"</span>: <span className="text-amber-300">"{component.archetype}"</span>,</div>
                <div><span className="text-sky-400">"styleTone"</span>: <span className="text-emerald-400">"{component.variant.styleTone}"</span>,</div>
                <div><span className="text-sky-400">"interactive"</span>: <span className="text-violet-400">true</span></div>
              </div>
            )}
          </div>
        );
      }

      // 9: Monthly Schedule Grid
      case 9: {
        const days = Array.from({ length: 14 }, (_, i) => i + 10);
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold flex items-center gap-1.5 ${tc.textPrimary}`}>
                <Calendar className={`w-3.5 h-3.5 ${tc.accentText}`} /> Release Window • Nov 2026
              </span>
              <span className={`text-[10px] font-mono ${tc.accentText}`}>Day {10 + (selectedIdx % 14)} Selected</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px]">
              {days.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`py-1.5 border ${tc.buttonRadius} cursor-pointer transition ${
                    selectedIdx % 14 === i ? `${tc.accentBg} text-white font-bold` : `${tc.surfaceSubtle} ${tc.textSecondary}`
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 10: Leaderboard Ranking List
      case 10: {
        const leaders = [
          { rank: '#1', name: 'chrono-edge-v4', score: '9,940 ops/s' },
          { rank: '#2', name: 'nvault-turbo-ui', score: '9,610 ops/s' },
          { rank: '#3', name: 'hyper-mesh-core', score: '9,180 ops/s' }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            {leaders.map((l, i) => (
              <div
                key={l.name}
                onClick={() => setSelectedIdx(i)}
                className={`flex items-center justify-between px-2.5 py-1.5 text-xs border ${tc.buttonRadius} cursor-pointer ${
                  selectedIdx === i ? tc.accentSoft : tc.surfaceSubtle
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`font-mono font-bold ${i === 0 ? 'text-amber-400' : tc.accentText}`}>{l.rank}</span>
                  <span className={`font-semibold ${tc.textPrimary}`}>{l.name}</span>
                </div>
                <span className="font-mono text-[11px] text-emerald-400">{l.score}</span>
              </div>
            ))}
          </div>
        );
      }

      // 11: API Endpoint Reference
      case 11: {
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0 font-mono text-[11px]">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px]">POST</span>
                <span className={`truncate ${tc.textPrimary}`}>/v2/vault/clusters/{vIdx + 1}/deploy</span>
              </div>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2.5 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer shrink-0`}
              >
                {active ? '200 OK (14ms)' : 'Send Request'}
              </button>
            </div>
            <div className={`px-2.5 py-1.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} flex justify-between`}>
              <span className={tc.textSecondary}>
                {active ? '{ "status": "deployed", "replicas": 6 }' : 'Headers: Authorization: Bearer nv_live_***'}
              </span>
              <span className="text-emerald-400">application/json</span>
            </div>
          </div>
        );
      }

      // 12: Diff Viewer Block
      case 12: {
        return (
          <div className={`w-full space-y-1 font-mono text-[10px] ${accentBar}`}>
            <div className="flex justify-between text-[10px] pb-0.5">
              <span className={tc.textMuted}>@@ -42,4 +42,5 @@ themeEngine.ts</span>
              <span className="text-emerald-400">+2 −1</span>
            </div>
            <div className="px-2 py-1 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">
              - const timeout = 5000;
            </div>
            <div className="px-2 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              + const timeout = {1200 + vIdx * 100}; // Adaptive P99 budget
            </div>
          </div>
        );
      }

      // 13: Environment Variable Table
      case 13: {
        const envs = [
          { k: 'NVAULT_EDGE_TOKEN', v: 'nv_live_98a7f6c5d4e3' },
          { k: 'DATABASE_POOL_URL', v: 'postgres://edge.nvault.internal:5432' }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center justify-between text-[11px]">
              <span className={`font-bold ${tc.textPrimary}`}>Encrypted Env Secrets</span>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`text-[10px] font-mono ${tc.accentText} cursor-pointer`}
              >
                {active ? 'Hide Values' : 'Reveal Values'}
              </button>
            </div>
            {envs.map((e) => (
              <div key={e.k} className={`flex items-center justify-between px-2.5 py-1.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <span className={tc.textPrimary}>{e.k}</span>
                <span className={tc.textMuted}>{active ? e.v : '••••••••••••••••••••'}</span>
              </div>
            ))}
          </div>
        );
      }

      // 14: Webhook Delivery Log
      case 14: {
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold ${tc.textPrimary}`}>Webhook Deliveries</span>
              <button
                type="button"
                onClick={() => setActive(!active)}
                className={`px-2 py-0.5 text-[10px] border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
              >
                {active ? 'Replayed ✓' : 'Replay Failed'}
              </button>
            </div>
            <div className={`flex items-center justify-between px-2.5 py-1.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <span className="text-emerald-400 font-bold">200 OK</span>
              <span className={tc.textPrimary}>invoice.paid</span>
              <span className={tc.textMuted}>wh_99a{vIdx} • 38ms</span>
            </div>
            <div className={`flex items-center justify-between px-2.5 py-1.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <span className={active ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                {active ? '200 OK' : '502 RETRY'}
              </span>
              <span className={tc.textPrimary}>cluster.scaled</span>
              <span className={tc.textMuted}>wh_99b{vIdx} • 112ms</span>
            </div>
          </div>
        );
      }

      // 15: Expandable Row Data Grid
      case 15: {
        const rows = [
          { name: 'pod-ingress-7f9b', cpu: '420m', mem: '1.2Gi', detail: 'Container image: registry.nvault.dev/envoy:v1.31' },
          { name: 'pod-worker-4c2a', cpu: '890m', mem: '2.8Gi', detail: 'Container image: registry.nvault.dev/rust-worker:v4.2' }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            {rows.map((r, i) => {
              const isOpen = selectedIdx % 2 === i;
              return (
                <div key={r.name} className={`border ${tc.surfaceSubtle} ${tc.buttonRadius} overflow-hidden`}>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(i)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] font-mono cursor-pointer"
                  >
                    <span className={`font-bold ${tc.textPrimary}`}>{isOpen ? '▼' : '▶'} {r.name}</span>
                    <span className={tc.accentText}>{r.cpu} / {r.mem}</span>
                  </button>
                  {isOpen && (
                    <div className={`px-2.5 py-1.5 text-[10px] font-mono ${tc.textSecondary} border-t ${tc.surfaceSubtle}`}>
                      {r.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      }

      // 16: Virtual Log Streamer
      case 16: {
        const lines = [
          '[15:04:01.102] INFO  edge::router — TLS handshake 1.4ms',
          '[15:04:01.418] WARN  cache::shard — Evicting cold key slab #14',
          '[15:04:01.904] INFO  worker::pool — Spawned 8 Tokio tasks'
        ].filter((l) => l.toLowerCase().includes(searchFilter.toLowerCase()));
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center gap-1.5">
              <Terminal className={`w-3.5 h-3.5 ${tc.accentText}`} />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter stdout stream (e.g. WARN)..."
                className={`flex-1 px-2 py-1 text-[10px] font-mono border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
              />
            </div>
            <div className={`p-2 bg-zinc-950 border border-zinc-800 ${tc.buttonRadius} font-mono text-[10px] text-zinc-300 space-y-0.5`}>
              {lines.map((l, i) => (
                <div key={i} className="truncate">{l}</div>
              ))}
            </div>
          </div>
        );
      }

      // 17: Tag Matrix Directory
      case 17: {
        const tags = ['zero-copy', 'wasm-simd', 'container-queries', 'aria-grid', 'sub-3ms', 'rust-ffi'];
        return (
          <div className={`w-full space-y-2 ${accentBar}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold flex items-center gap-1 ${tc.textPrimary}`}>
                <Tag className={`w-3.5 h-3.5 ${tc.accentText}`} /> Capability Tag Matrix
              </span>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>Active: #{tags[selectedIdx % tags.length]}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedIdx(i)}
                  className={`px-2 py-1 text-[10px] font-mono border ${tc.buttonRadius} cursor-pointer transition ${
                    selectedIdx % tags.length === i ? `${tc.accentBg} text-white` : `${tc.surfaceSubtle} ${tc.textSecondary}`
                  }`}
                >
                  #{t}
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 18: Permission Role Matrix
      case 18: {
        const perms = ['Deploy Production', 'Rotate KMS Keys', 'Billing Admin'];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold ${tc.textPrimary}`}>RBAC Policy • {component.variant.label}</span>
              <span className={`text-[10px] font-mono ${tc.accentText}`}>Role: Staff Eng</span>
            </div>
            {perms.map((p, i) => (
              <div key={p} className={`flex items-center justify-between px-2.5 py-1 text-[11px] border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <span className={tc.textPrimary}>{p}</span>
                <button
                  type="button"
                  onClick={() => toggleCheck(i)}
                  className={`px-2 py-0.5 text-[10px] font-mono ${tc.buttonRadius} cursor-pointer ${
                    checkedMap[i] ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {checkedMap[i] ? 'ALLOW ✓' : 'DENY'}
                </button>
              </div>
            ))}
          </div>
        );
      }

      // 19: Database Schema Card
      case 19:
      default: {
        const cols = [
          { col: 'id', type: 'uuid', key: 'PK' },
          { col: 'tenant_id', type: 'varchar(64)', key: 'FK' },
          { col: 'payload_jsonb', type: 'jsonb', key: 'GIN' }
        ];
        return (
          <div className={`w-full space-y-1.5 ${accentBar}`}>
            <div className="flex items-center justify-between text-xs">
              <span className={`font-bold font-mono flex items-center gap-1.5 ${tc.textPrimary}`}>
                <Database className={`w-3.5 h-3.5 ${tc.accentText}`} /> public.vault_events_{vIdx}
              </span>
              <span className="text-[10px] font-mono text-emerald-400">3 Indexes</span>
            </div>
            <div className={`border ${tc.surfaceSubtle} ${tc.buttonRadius} divide-y divide-zinc-800/60 font-mono text-[10px]`}>
              {cols.map((c) => (
                <div key={c.col} className="flex items-center justify-between px-2.5 py-1">
                  <span className={tc.textPrimary}>{c.col}</span>
                  <span className={tc.textMuted}>{c.type}</span>
                  <span className={`px-1.5 py-0.2 rounded ${tc.accentSoft}`}>{c.key}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }
    }
  }

  // ============================================================================
  // CATEGORY 3: CHARTS (16 Archetypes, archetypeIndex 0..15)
  // ============================================================================
  switch (aIdx) {
    // 0: Revenue Area Sparkline
    case 0: {
      const pts = active
        ? '0,42 25,35 50,38 75,22 100,26 125,14 150,18 175,8 200,4'
        : '0,45 25,40 50,32 75,36 100,24 125,20 150,12 175,15 200,6';
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between">
            <div>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>ARR VELOCITY ({component.variant.badge})</span>
              <div className={`text-sm font-extrabold font-mono ${tc.textPrimary}`}>
                ${active ? '2,840,910' : '2,412,500'} <span className="text-xs text-emerald-400">+24.8%</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActive(!active)}
              className={`px-2 py-0.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
            >
              {active ? 'Q4 Projection' : 'Q3 Actual'}
            </button>
          </div>
          <svg viewBox="0 0 200 50" className="w-full h-12 overflow-visible">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className={tc.accentText}
              points={pts}
            />
          </svg>
        </div>
      );
    }

    // 1: KPI Delta Stat Card
    case 1: {
      const stats = [
        { label: 'P95 Edge Latency', val: `${14 - (vIdx % 5)}ms`, delta: '-18.2%' },
        { label: 'Cache Hit Ratio', val: `99.${vIdx}%`, delta: '+1.4%' }
      ];
      return (
        <div className={`w-full grid grid-cols-2 gap-2 ${accentBar}`}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              onClick={() => setSelectedIdx(i)}
              className={`p-2.5 border ${tc.buttonRadius} cursor-pointer transition ${
                selectedIdx % 2 === i ? `${tc.accentSoft} ${tc.accentBorder}` : tc.surfaceSubtle
              }`}
            >
              <div className={`text-[10px] ${tc.textMuted}`}>{s.label}</div>
              <div className={`text-sm font-extrabold font-mono ${tc.textPrimary} mt-0.5`}>{s.val}</div>
              <div className="text-[10px] font-mono text-emerald-400 mt-0.5">{s.delta} vs last wk</div>
            </div>
          ))}
        </div>
      );
    }

    // 2: Circular Quota Ring
    case 2: {
      const r = 22;
      const circ = 2 * Math.PI * r;
      const offset = circ - (sliderVal / 100) * circ;
      return (
        <div className={`w-full flex items-center justify-between gap-3 ${accentBar}`}>
          <div className="flex items-center gap-3">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r={r} stroke="currentColor" strokeWidth="5" fill="none" className="text-zinc-800" />
              <circle
                cx="28"
                cy="28"
                r={r}
                stroke="currentColor"
                strokeWidth="5"
                fill="none"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className={tc.accentText}
              />
            </svg>
            <div>
              <h4 className={`text-xs font-bold ${tc.textPrimary}`}>GPU Compute Quota</h4>
              <p className={`text-[11px] font-mono ${tc.accentText}`}>{sliderVal}% Allocated</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSliderVal((sliderVal + 15) % 100 || 25)}
            className={`px-2.5 py-1 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
          >
            + Boost
          </button>
        </div>
      );
    }

    // 3: Stacked Bar Breakdown
    case 3: {
      const segs = [
        { label: 'Compute', pct: 48, color: 'bg-indigo-500' },
        { label: 'Storage', pct: 32, color: 'bg-emerald-500' },
        { label: 'Network', pct: 20, color: 'bg-amber-500' }
      ];
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-bold ${tc.textPrimary}`}>Cloud Spend Breakdown</span>
            <span className={`font-mono text-[11px] ${tc.accentText}`}>$14,{200 + vIdx * 50}/mo</span>
          </div>
          <div className="w-full h-3 rounded-full overflow-hidden flex gap-0.5">
            {segs.map((s, i) => (
              <div
                key={s.label}
                onClick={() => setSelectedIdx(i)}
                style={{ width: `${s.pct}%` }}
                className={`${s.color} h-full cursor-pointer transition-opacity hover:opacity-80`}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-mono">
            {segs.map((s) => (
              <span key={s.label} className={tc.textSecondary}>
                {s.label}: {s.pct}%
              </span>
            ))}
          </div>
        </div>
      );
    }

    // 4: Latency Gauge Meter
    case 4: {
      const ms = Math.round(sliderVal * 0.45);
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold ${tc.textPrimary}`}>Global P99 Latency Gauge</span>
            <span className={`text-xs font-mono font-bold ${ms < 25 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {ms} ms
            </span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            value={sliderVal}
            onChange={(e) => setSliderVal(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer h-1.5"
          />
          <div className={`flex justify-between text-[10px] font-mono ${tc.textMuted}`}>
            <span>0ms (Optimal)</span>
            <span>25ms SLA</span>
            <span>50ms Alert</span>
          </div>
        </div>
      );
    }

    // 5: Contribution Heatmap Grid
    case 5: {
      const cells = Array.from({ length: 28 }, (_, i) => (i * 7 + vIdx * 3) % 4);
      const tones = ['bg-zinc-800/70', 'bg-emerald-900/70', 'bg-emerald-600/80', 'bg-emerald-400'];
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-bold ${tc.textPrimary}`}>{1240 + vIdx * 80} Production Deployments</span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>Cell #{selectedIdx + 1}</span>
          </div>
          <div className="grid grid-cols-14 gap-1">
            {cells.map((lvl, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedIdx(i)}
                className={`h-3.5 rounded-xs ${tones[lvl]} cursor-pointer hover:ring-1 hover:ring-white`}
              />
            ))}
          </div>
        </div>
      );
    }

    // 6: Conversion Funnel Bar
    case 6: {
      const stages = [
        { name: '1. Landing Visits', pct: 100, count: '48,200' },
        { name: '2. Workspace Created', pct: 64, count: '30,848' },
        { name: '3. Production Deploy', pct: 38 + (vIdx % 10), count: '18,912' }
      ];
      return (
        <div className={`w-full space-y-1.5 ${accentBar}`}>
          {stages.map((s, i) => (
            <div key={s.name} onClick={() => setSelectedIdx(i)} className="space-y-0.5 cursor-pointer">
              <div className="flex justify-between text-[10px] font-mono">
                <span className={tc.textPrimary}>{s.name}</span>
                <span className={tc.accentText}>{s.count} ({s.pct}%)</span>
              </div>
              <div className="w-full h-2 bg-zinc-800/80 rounded-full overflow-hidden">
                <div className={`h-full ${tc.accentBg}`} style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      );
    }

    // 7: Storage Usage Bar
    case 7: {
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <HardDrive className={`w-3.5 h-3.5 ${tc.accentText}`} /> NVMe Volume /dev/nvme0n1
            </span>
            <span className={`text-[11px] font-mono ${tc.textSecondary}`}>{sliderVal}0 GB / 1 TB</span>
          </div>
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className={`h-full ${tc.accentBg} transition-all`} style={{ width: `${sliderVal}%` }} />
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className={tc.textMuted}>Snapshots: 142 GB • Logs: 64 GB</span>
            <button
              type="button"
              onClick={() => setSliderVal(Math.max(20, sliderVal - 15))}
              className={`px-2 py-0.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
            >
              Purge Cache
            </button>
          </div>
        </div>
      );
    }

    // 8: Live Ticker Tape
    case 8: {
      const pairs = [
        { sym: 'NVLT/USD', price: '142.80', chg: '+8.4%' },
        { sym: 'COMPUTE/HR', price: '0.420', chg: '-2.1%' },
        { sym: 'EDGE/REQ', price: '0.0018', chg: '+1.9%' }
      ];
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-emerald-400">● SPOT TELEMETRY FEED</span>
            <span className={tc.textMuted}>{component.variant.badge}</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {pairs.map((p, i) => (
              <div
                key={p.sym}
                onClick={() => setSelectedIdx(i)}
                className={`p-1.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} text-center cursor-pointer`}
              >
                <div className={`text-[9px] font-mono ${tc.textMuted}`}>{p.sym}</div>
                <div className={`text-xs font-bold font-mono ${tc.textPrimary}`}>${p.price}</div>
                <div className={`text-[9px] font-mono ${p.chg.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {p.chg}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 9: Multi-Axis Radar Widget
    case 9: {
      return (
        <div className={`w-full flex items-center justify-between gap-3 ${accentBar}`}>
          <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0">
            <polygon points="40,6 72,28 60,68 20,68 8,28" fill="none" stroke="currentColor" strokeWidth="1" className="text-zinc-700" />
            <polygon
              points={active ? '40,10 68,30 56,64 24,60 14,30' : '40,14 62,32 54,60 22,64 16,32'}
              fill="currentColor"
              fillOpacity="0.25"
              stroke="currentColor"
              strokeWidth="2"
              className={tc.accentText}
            />
          </svg>
          <div className="flex-1 space-y-1">
            <h4 className={`text-xs font-bold ${tc.textPrimary}`}>Architecture Health Score</h4>
            <p className={`text-[10px] ${tc.textSecondary}`}>Throughput: 98 • Security: 96 • A11y: 100</p>
            <button
              type="button"
              onClick={() => setActive(!active)}
              className={`px-2 py-0.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
            >
              {active ? 'Compare Baseline' : 'Toggle Benchmark'}
            </button>
          </div>
        </div>
      );
    }

    // 10: Uptime Status Strip
    case 10: {
      const bars = Array.from({ length: 24 }, (_, i) => (i === 17 && vIdx % 3 === 0 ? 'warn' : 'ok'));
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-bold ${tc.textPrimary}`}>API Gateway Uptime (30d)</span>
            <span className="font-mono text-[11px] text-emerald-400">99.98{vIdx}%</span>
          </div>
          <div className="flex gap-1 h-5">
            {bars.map((st, i) => (
              <div
                key={i}
                onClick={() => setSelectedIdx(i)}
                className={`flex-1 rounded-xs cursor-pointer ${
                  st === 'ok' ? 'bg-emerald-500/80 hover:bg-emerald-400' : 'bg-amber-400'
                }`}
                title={`Day ${i + 1}: ${st === 'ok' ? '100% Operational' : 'Minor Route Flap'}`}
              />
            ))}
          </div>
        </div>
      );
    }

    // 11: Cohort Retention Matrix
    case 11: {
      const cohorts = [
        { wk: 'W1 Cohort', c: [100, 84, 76, 71] },
        { wk: 'W2 Cohort', c: [100, 88, 79, 74] }
      ];
      return (
        <div className={`w-full space-y-1.5 font-mono text-[10px] ${accentBar}`}>
          <div className="flex justify-between">
            <span className={`font-bold ${tc.textPrimary}`}>WEEKLY RETENTION MATRIX</span>
            <span className={tc.accentText}>D1 → D30</span>
          </div>
          {cohorts.map((row) => (
            <div key={row.wk} className="grid grid-cols-5 gap-1 items-center">
              <span className={tc.textSecondary}>{row.wk}</span>
              {row.c.map((pct, i) => (
                <div
                  key={i}
                  className={`py-1 text-center rounded ${
                    pct > 85 ? 'bg-indigo-500/40 text-white' : 'bg-indigo-500/20 text-indigo-300'
                  }`}
                >
                  {pct}%
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    }

    // 12: Real-Time RPS Histogram
    case 12: {
      const buckets = [42, 68, 54, 92, 81, 64, 96, 74, 88, 79, 95, 86];
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <BarChart3 className={`w-3.5 h-3.5 ${tc.accentText}`} /> Live Edge Requests/sec
            </span>
            <span className="font-mono text-xs font-bold text-emerald-400">{18420 + vIdx * 310} RPS</span>
          </div>
          <div className="flex items-end gap-1 h-10">
            {buckets.map((b, i) => (
              <div
                key={i}
                onClick={() => setSelectedIdx(i)}
                style={{ height: `${selectedIdx === i ? 100 : b}%` }}
                className={`flex-1 rounded-t-xs cursor-pointer transition-all ${
                  selectedIdx === i ? 'bg-emerald-400' : tc.accentBg
                }`}
              />
            ))}
          </div>
        </div>
      );
    }

    // 13: Donut Allocation Card
    case 13: {
      return (
        <div className={`w-full flex items-center justify-between gap-3 ${accentBar}`}>
          <svg viewBox="0 0 42 42" className="w-14 h-14">
            <circle cx="21" cy="21" r="15.9" fill="transparent" stroke="#27272a" strokeWidth="5" />
            <circle
              cx="21"
              cy="21"
              r="15.9"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="5"
              strokeDasharray={`${sliderVal} ${100 - sliderVal}`}
              strokeDashoffset="25"
              className={tc.accentText}
            />
          </svg>
          <div className="flex-1 space-y-1">
            <div className="flex justify-between text-xs">
              <span className={`font-bold ${tc.textPrimary}`}>Token Budget Split</span>
              <span className={`font-mono ${tc.accentText}`}>{sliderVal}% Inference</span>
            </div>
            <p className={`text-[10px] ${tc.textMuted}`}>Embeddings: {100 - sliderVal}% • Fine-Tuning: 0%</p>
            <button
              type="button"
              onClick={() => setSliderVal(sliderVal === 72 ? 54 : 72)}
              className={`text-[10px] font-mono ${tc.accentText} cursor-pointer`}
            >
              Rebalance Weights ↻
            </button>
          </div>
        </div>
      );
    }

    // 14: Goal Milestone Progress
    case 14: {
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-bold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Award className={`w-3.5 h-3.5 ${tc.accentText}`} /> Zero-Latency Migration Target
            </span>
            <span className="font-mono text-xs font-bold text-emerald-400">{sliderVal}/100 Services</span>
          </div>
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className={`h-full ${tc.accentBg} transition-all`} style={{ width: `${sliderVal}%` }} />
          </div>
          <div className="flex justify-between text-[10px] font-mono">
            <span className={tc.textMuted}>Phase 3 Cutover Ready</span>
            <button
              type="button"
              onClick={() => setSliderVal(Math.min(100, sliderVal + 10))}
              className={`${tc.accentText} cursor-pointer font-semibold`}
            >
              + Advance Milestone
            </button>
          </div>
        </div>
      );
    }

    // 15: Cpu & Memory Spark Strip
    case 15:
    default: {
      return (
        <div className={`w-full space-y-2 ${accentBar}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-bold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Cpu className={`w-3.5 h-3.5 ${tc.accentText}`} /> Worker Node Telemetry
            </span>
            <span className="font-mono text-[10px] text-emerald-400">64 vCPU • 256GB RAM</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <div className="flex justify-between">
                <span className={tc.textMuted}>CPU LOAD</span>
                <span className={tc.accentText}>{34 + vIdx * 3}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                <div className={`h-full ${tc.accentBg}`} style={{ width: `${34 + vIdx * 3}%` }} />
              </div>
            </div>
            <div className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <div className="flex justify-between">
                <span className={tc.textMuted}>MEM RSS</span>
                <span className="text-emerald-400">{52 + vIdx * 2}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${52 + vIdx * 2}%` }} />
              </div>
            </div>
          </div>
        </div>
      );
    }
  }
};

// ============================================================================
// CODE GENERATOR FOR ALL 56 ARCHETYPES × 10 VARIANTS IN GROUP B
// ============================================================================
export function generateGroupBCode(
  component: VaultComponent,
  settings: PlaygroundSettings,
  format: 'tsx' | 'jsx'
): string {
  const tc = resolveThemeClasses(component, settings);
  const isTS = format === 'tsx';
  const funcName = `Nv${component.codeId.replace('-', '')}_${component.archetype.replace(/[^a-zA-Z0-9]/g, '')}`;
  const propsType = isTS ? `({ className = '' }: { className?: string })` : `({ className = '' })`;
  const vIdx = component.variantIndex;

  if (component.category === 'cards') {
    return `import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';

/**
 * NvAULT ${component.codeId} — ${component.name}
 * Category: ${component.categoryName} (Archetype #${component.archetypeIndex + 1}/20: ${component.archetype})
 * Variant: ${component.variant.label} (${component.variant.badge} • tone: ${component.variant.styleTone})
 * Theme: ${settings.theme} | Accent: ${settings.accent} | Radius: ${settings.radius}
 */
export function ${funcName}${propsType} {
  const [active, setActive] = useState${isTS ? '<boolean>' : ''}(false);
  const [selectedSlot, setSelectedSlot] = useState${isTS ? '<number>' : ''}(${vIdx % 3});

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-lg ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-3 transition-all">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 text-[11px] font-mono border ${tc.accentSoft} ${tc.buttonRadius}">
            ${component.codeId} • ${component.variant.badge}
          </span>
          <Sparkles className="w-4 h-4 ${tc.accentText}" />
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-bold tracking-tight ${tc.textPrimary}">
            ${component.archetype} — ${component.variant.label}
          </h3>
          <p className="text-xs ${tc.textSecondary}">
            ${component.description}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1">
          {['Metric A', 'Metric B', 'Metric C'].map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setSelectedSlot(idx)}
              className={\`px-2.5 py-1.5 text-xs font-mono border text-left transition cursor-pointer ${tc.buttonRadius} \${
                selectedSlot === idx ? '${tc.accentSoft} ${tc.accentBorder}' : '${tc.surfaceSubtle} ${tc.textSecondary}'
              }\`}
            >
              {label} #{idx + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t ${tc.surfaceSubtle}">
          <span className="text-[11px] font-mono ${tc.textMuted}">
            Slot #{selectedSlot + 1} active
          </span>
          <button
            type="button"
            onClick={() => setActive(!active)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} cursor-pointer transition"
          >
            {active ? <Check className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            <span>{active ? 'Confirmed' : 'Inspect Card'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
`;
  }

  if (component.category === 'data-display') {
    return `import React, { useState } from 'react';
import { ArrowUpDown, Terminal, Check, Copy } from 'lucide-react';

/**
 * NvAULT ${component.codeId} — ${component.name}
 * Category: ${component.categoryName} (Archetype #${component.archetypeIndex + 1}/20: ${component.archetype})
 * Variant: ${component.variant.label} (${component.variant.badge})
 */
export function ${funcName}${propsType} {
  const [sortAsc, setSortAsc] = useState${isTS ? '<boolean>' : ''}(true);
  const [filter, setFilter] = useState${isTS ? '<string>' : ''}('');
  const [selectedRow, setSelectedRow] = useState${isTS ? '<number>' : ''}(0);

  const records = [
    { id: 'ROW-01', key: '${component.archetype}', latency: ${12 + vIdx}, status: 'Healthy' },
    { id: 'ROW-02', key: '${component.variant.label}', latency: ${24 + vIdx}, status: 'Synced' },
    { id: 'ROW-03', key: 'Edge Replica #${vIdx + 1}', latency: ${18 + vIdx}, status: 'Verified' }
  ]
    .filter((r) => r.key.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => (sortAsc ? a.latency - b.latency : b.latency - a.latency));

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-xl ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono ${tc.accentText}">${component.codeId} • ${component.variant.badge}</span>
            <h3 className="text-sm font-bold ${tc.textPrimary}">${component.archetype}</h3>
          </div>
          <button
            type="button"
            onClick={() => setSortAsc(!sortAsc)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>Sort {sortAsc ? 'ASC' : 'DESC'}</span>
          </button>
        </div>

        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter ${component.archetype.toLowerCase()} records..."
          className="w-full px-3 py-1.5 text-xs font-mono border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none"
        />

        <div className="divide-y divide-zinc-800/60 border ${tc.surfaceSubtle} ${tc.buttonRadius} overflow-hidden">
          {records.map((row, idx) => (
            <div
              key={row.id}
              onClick={() => setSelectedRow(idx)}
              className={\`flex items-center justify-between px-3 py-2 text-xs font-mono cursor-pointer \${
                selectedRow === idx ? '${tc.accentSoft}' : ''
              }\`}
            >
              <span className="font-bold ${tc.textPrimary}">{row.id}</span>
              <span className="${tc.textSecondary}">{row.key}</span>
              <span className="${tc.accentText}">{row.latency}ms</span>
              <span className="text-emerald-400">● {row.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
`;
  }

  // Category 3: Charts & Micro-Viz
  return `import React, { useState } from 'react';
import { TrendingUp, BarChart3, RefreshCw } from 'lucide-react';

/**
 * NvAULT ${component.codeId} — ${component.name}
 * Category: ${component.categoryName} (Archetype #${component.archetypeIndex + 1}/16: ${component.archetype})
 * Variant: ${component.variant.label} (${component.variant.badge})
 */
export function ${funcName}${propsType} {
  const [seriesToggle, setSeriesToggle] = useState${isTS ? '<boolean>' : ''}(false);
  const [quota, setQuota] = useState${isTS ? '<number>' : ''}(${62 + vIdx * 3});

  const series = seriesToggle
    ? [45, 72, 60, 94, 82, 70, 98, 88]
    : [32, 58, 74, 65, 86, 78, 91, 84];

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-lg ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono ${tc.accentText}">${component.codeId} • ${component.variant.badge}</span>
            <h3 className="text-sm font-bold ${tc.textPrimary}">${component.archetype}</h3>
          </div>
          <button
            type="button"
            onClick={() => setSeriesToggle(!seriesToggle)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{seriesToggle ? 'Projected' : 'Realtime'}</span>
          </button>
        </div>

        <div className="flex items-end gap-1.5 h-16 pt-2">
          {series.map((val, i) => (
            <div
              key={i}
              onClick={() => setQuota(val)}
              style={{ height: \`\${val}%\` }}
              className="flex-1 ${tc.accentBg} rounded-t-sm cursor-pointer transition-all hover:opacity-80"
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-xs font-mono pt-1 border-t ${tc.surfaceSubtle}">
          <span className="${tc.textSecondary}">Selected Metric: {quota}%</span>
          <span className="text-emerald-400 inline-flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4%
          </span>
        </div>
      </div>
    </div>
  );
}
`;
}
