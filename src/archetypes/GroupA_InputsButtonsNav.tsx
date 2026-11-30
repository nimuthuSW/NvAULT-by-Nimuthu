import React, { useState, useEffect } from 'react';
import {
  Mail, Lock, Eye, EyeOff, Check, X, ShieldCheck, RefreshCw, Smartphone, KeyRound,
  AlertCircle, Sparkles, ArrowRight, Copy, FolderOpen, Image as ImageIcon, Upload,
  UploadCloud, Sliders, Tag, Plus, Repeat, Calendar, Palette, CreditCard, Phone,
  Edit3, Bold, Italic, Link2, List, AtSign, Clock, ToggleLeft, Radio, Minus,
  Terminal, Search, Maximize2, FileText, Trash2, ChevronDown, Loader2, Share2,
  Command, Wand2, AlertTriangle, Bookmark, Play, Pause, Mic, Download,
  Sun, Moon, Layers, Bell, Compass, Home, Settings, User, Folder, ChevronRight,
  Menu, Grid, CheckCircle2, Globe, HelpCircle, Filter, Zap, Volume2, Hash
} from 'lucide-react';
import { PlaygroundSettings, VaultComponent } from '../data/registry';
import { resolveThemeClasses, ThemeClasses } from '../utils/themeEngine';
import { Batch001Renderer, generateBatch001Code } from '../batches/Batch001_Inputs';
import rawMediaGalleryDialog from '../media-library/MediaGalleryDialog.js?raw';
import rawMediaPickerField from '../media-library/MediaPickerField.js?raw';

/**
 * Helper to generate variant-specific visual modifier classes and badges
 * so all 10 variants (0..9) of an archetype look and behave distinctly.
 */
function getVariantDecor(component: VaultComponent, tc: ThemeClasses, isLight: boolean) {
  const v = component.variantIndex; // 0..9
  const tone = component.variant.styleTone;

  const wrapperMod = (() => {
    switch (tone) {
      case 'glass':
        return isLight
          ? 'bg-white/75 backdrop-blur-md border border-zinc-200/80 shadow-sm'
          : 'bg-zinc-900/60 backdrop-blur-md border border-white/10 shadow-inner';
      case 'minimal':
        return isLight
          ? 'bg-transparent border-b border-zinc-200 rounded-none'
          : 'bg-transparent border-b border-zinc-800 rounded-none';
      case 'bordered':
        return isLight
          ? 'bg-zinc-50/60 border border-dashed border-zinc-300'
          : 'bg-zinc-950/60 border border-dashed border-zinc-700';
      case 'elevated':
        return isLight
          ? 'bg-white border border-zinc-100 shadow-lg shadow-zinc-200/80'
          : 'bg-zinc-900 border border-zinc-800 shadow-xl shadow-black/80';
      case 'gradient':
        return isLight
          ? 'bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/80 border border-indigo-200/70'
          : 'bg-gradient-to-br from-indigo-950/40 via-zinc-900 to-violet-950/40 border border-indigo-500/30';
      case 'brutalist':
        return isLight
          ? 'bg-amber-50/70 border-2 border-zinc-900 shadow-[3px_3px_0px_0px_#18181b] rounded-none'
          : 'bg-zinc-900 border-2 border-zinc-100 shadow-[3px_3px_0px_0px_#f4f4f5] rounded-none';
      case 'soft':
        return isLight
          ? 'bg-zinc-100/90 border border-transparent'
          : 'bg-zinc-800/70 border border-transparent';
      case 'neon':
        return `bg-zinc-950 border ${tc.accentBorder} shadow-[0_0_15px_rgba(99,102,241,0.2)]`;
      case 'split':
        return isLight
          ? 'bg-white border-l-4 border-l-indigo-600 border border-zinc-200'
          : 'bg-zinc-900/90 border-l-4 border-l-indigo-500 border border-zinc-800';
      case 'interactive':
      default:
        return `${tc.surfaceSubtle} border hover:border-indigo-500/50 transition-all`;
    }
  })();

  const headerPill = [
    'Obsidian Glass', 'Minimal Studio', '1px Precision', 'Elevated Float', 'Aurora Mesh',
    'Neo-Brutalist', 'Tactile Matte', 'Cyber Pulse', 'Dual Split', 'Stateful Motion'
  ][v] || component.variant.badge;

  return { wrapperMod, headerPill, v, tone };
}

/* ============================================================================
 * 1. INPUTS & FORMS RENDERER (24 Archetypes × 10 Variants = 240 Components)
 * ========================================================================== */
const InputsArchetypeRenderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const isLight = settings.theme === 'light';
  const { wrapperMod, headerPill, v } = getVariantDecor(component, tc, isLight);
  const arch = component.archetypeIndex; // 0..23

  // Archetypes 0 & 1 are Batch 001 (NV-0001..NV-0020)
  if (component.batchNumber === 1) {
    return <Batch001Renderer component={component} settings={settings} />;
  }

  // Local Interactive States across inputs
  const [selectedIdx, setSelectedIdx] = useState<number>(v % 3);
  const [inserted, setInserted] = useState(false);
  const [files, setFiles] = useState<Array<{ name: string; size: string; progress: number }>>([
    { name: `hero-banner-v${v + 1}.webp`, size: '1.4 MB', progress: 100 },
    { name: `brand-guideline-${v + 1}.pdf`, size: '3.2 MB', progress: 65 + (v * 3) % 30 }
  ]);
  const [minVal, setMinVal] = useState(20 + v * 2);
  const [maxVal, setMaxVal] = useState(75 + (v % 4) * 5);
  const [tags, setTags] = useState<string[]>(['React 19', 'Tailwind v4', component.variant.badge]);
  const [tagDraft, setTagDraft] = useState('');
  const [amountA, setAmountA] = useState<string>(String((v + 1) * 150));
  const [swapped, setSwapped] = useState(false);
  const [dateStart, setDateStart] = useState(10 + (v % 5));
  const [dateEnd, setDateEnd] = useState(16 + (v % 5));
  const [colorHex, setColorHex] = useState(
    ['#6366F1', '#10B981', '#F43F5E', '#F59E0B', '#8B5CF6', '#06B6D4', '#EC4899', '#14B8A6', '#3B82F6', '#84CC16'][v]
  );
  const [cardNum, setCardNum] = useState(`4532 •••• •••• ${1020 + v * 73}`);
  const [cardExp, setCardExp] = useState(`0${(v % 9) + 1}/28`);
  const [cardCvc, setCardCvc] = useState(`${310 + v * 19}`);
  const [countryIdx, setCountryIdx] = useState(v % 4);
  const [phoneNum, setPhoneNum] = useState(`(555) 019-${2830 + v}`);
  const [pwd, setPwd] = useState(v % 2 === 0 ? 'NvAult#2025!Pro' : 'DesignSys99');
  const [showPwd, setShowPwd] = useState(false);
  const [editing, setEditing] = useState(false);
  const [inlineVal, setInlineVal] = useState(`Production Cluster #${v + 1} (${headerPill})`);
  const [formats, setFormats] = useState<string[]>(['bold', v % 2 === 0 ? 'italic' : 'code']);
  const [richText, setRichText] = useState(`Shipping ${component.codeId} with zero runtime overhead.`);
  const [mentionQuery, setMentionQuery] = useState('nim');
  const [pickedUser, setPickedUser] = useState('@nimuthu');
  const [slotIdx, setSlotIdx] = useState(v % 6);
  const [toggleOn, setToggleOn] = useState(v % 2 === 0);
  const [segIdx, setSegIdx] = useState(v % 3);
  const [qty, setQty] = useState(v + 2);
  const [masked, setMasked] = useState(true);
  const [copied, setCopied] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [mdTab, setMdTab] = useState<'write' | 'preview'>('write');
  const [mdSource, setMdSource] = useState(`### ${component.codeId} Release\n- **Style**: ${headerPill}\n- **Status**: Ready to ship`);

  switch (arch) {
    // 2: Media Gallery Dialog & Picker
    case 2:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2.5`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <ImageIcon className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Media Picker • {headerPill}
            </span>
            <span className={`px-1.5 py-0.5 text-[10px] font-mono rounded border ${tc.accentSoft}`}>
              {1200 + v * 100} × 800 px
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 0, label: `Assets (${v + 3})`, isFolder: true, fit: true },
              { id: 1, label: `hero-v${v + 1}.webp`, isFolder: false, fit: true },
              { id: 2, label: `raw-wide-${v}.png`, isFolder: false, fit: v % 3 === 0 }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(item.id)}
                className={`relative aspect-[3/2] rounded-lg border p-1.5 flex flex-col justify-between text-left transition cursor-pointer ${
                  selectedIdx === item.id ? `${tc.accentBorder} ring-2 ${tc.accentRing}` : tc.surfaceSubtle
                }`}
              >
                {item.isFolder ? (
                  <FolderOpen className={`w-4 h-4 ${tc.accentText}`} />
                ) : (
                  <span
                    className={`px-1 py-0.2 rounded text-[9px] font-mono w-fit ${
                      item.fit ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}
                  >
                    {item.fit ? 'FIT OK' : 'MISMATCH'}
                  </span>
                )}
                <span className={`text-[10px] font-mono truncate w-full ${tc.textPrimary}`}>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between pt-0.5 text-[11px]">
            <span className={tc.textMuted}>{component.codeId} • Item #{selectedIdx + 1} selected</span>
            <button
              type="button"
              onClick={() => setInserted(!inserted)}
              className={`px-2.5 py-1 ${tc.buttonRadius} text-[11px] font-semibold text-white ${tc.accentBg} ${tc.accentHover} cursor-pointer`}
            >
              {inserted ? 'Inserted ✓' : 'Insert Asset'}
            </button>
          </div>
        </div>
      );

    // 3: File Dropzone Upload
    case 3:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} space-y-2.5`}>
          <div
            onClick={() =>
              setFiles((prev) => [
                ...prev.slice(-2),
                { name: `upload-${prev.length + 1}.svg`, size: '420 KB', progress: 100 }
              ])
            }
            className={`border-2 border-dashed ${tc.surfaceSubtle} hover:${tc.accentBorder} ${tc.buttonRadius} p-3 text-center cursor-pointer transition`}
          >
            <UploadCloud className={`w-5 h-5 mx-auto mb-1 ${tc.accentText}`} />
            <p className={`text-xs font-medium ${tc.textPrimary}`}>
              Drop files or <span className={`underline ${tc.accentText}`}>browse</span> ({headerPill})
            </p>
            <p className={`text-[10px] ${tc.textMuted}`}>SVG, PNG, WEBP up to {(v + 1) * 5}MB</p>
          </div>
          <div className="space-y-1">
            {files.map((f, i) => (
              <div key={i} className={`flex items-center justify-between px-2.5 py-1.5 text-[11px] rounded border ${tc.surfaceSubtle}`}>
                <span className={`font-mono truncate max-w-[150px] ${tc.textPrimary}`}>{f.name}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] ${tc.textMuted}`}>{f.size}</span>
                  <button
                    type="button"
                    onClick={() => setFiles(files.filter((_, idx) => idx !== i))}
                    className="text-zinc-400 hover:text-rose-400 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    // 4: Dual Range Slider
    case 4:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} space-y-3`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${tc.textPrimary}`}>Price Range ({headerPill})</span>
            <span className={`px-2 py-0.5 text-[11px] font-mono rounded border ${tc.accentSoft}`}>
              ${minVal * 10} – ${maxVal * 10}
            </span>
          </div>
          {/* Mini Histogram for variants */}
          <div className="flex items-end gap-1 h-8 px-1">
            {[25, 45, 70, 95, 60, 85, 100, 75, 50, 35, 65, 40].map((h, idx) => {
              const pct = (idx / 11) * 100;
              const active = pct >= minVal && pct <= maxVal;
              return (
                <div
                  key={idx}
                  style={{ height: `${Math.max(20, (h + v * 7) % 100)}%` }}
                  className={`flex-1 rounded-t transition-colors ${active ? tc.accentBg : 'bg-zinc-700/30'}`}
                />
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={`text-[10px] ${tc.textMuted}`}>Min (${minVal * 10})</label>
              <input
                type="range"
                min={0}
                max={maxVal - 5}
                value={minVal}
                onChange={(e) => setMinVal(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer h-1.5"
              />
            </div>
            <div>
              <label className={`text-[10px] ${tc.textMuted}`}>Max (${maxVal * 10})</label>
              <input
                type="range"
                min={minVal + 5}
                max={100}
                value={maxVal}
                onChange={(e) => setMaxVal(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer h-1.5"
              />
            </div>
          </div>
        </div>
      );

    // 5: Multi-Tag Chip Input
    case 5:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-[11px]">
            <span className={`font-semibold ${tc.textPrimary}`}>Stack Skills • {headerPill}</span>
            <span className={tc.textMuted}>{tags.length}/6 tags</span>
          </div>
          <div className={`flex flex-wrap items-center gap-1.5 p-2 border ${tc.inputBg} ${tc.buttonRadius}`}>
            {tags.map((t, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium border ${tc.accentSoft} ${tc.buttonRadius}`}
              >
                <Tag className="w-2.5 h-2.5" />
                {t}
                <button
                  type="button"
                  onClick={() => setTags(tags.filter((_, idx) => idx !== i))}
                  className="hover:text-rose-400 cursor-pointer"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={tagDraft}
              onChange={(e) => setTagDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && tagDraft.trim()) {
                  e.preventDefault();
                  setTags([...tags, tagDraft.trim()]);
                  setTagDraft('');
                }
              }}
              placeholder="+ Add tag & Enter..."
              className="flex-1 min-w-[90px] text-xs bg-transparent focus:outline-none py-0.5"
            />
          </div>
        </div>
      );

    // 6: Currency & Crypto Swap Input
    case 6: {
      const rate = swapped ? 0.00031 : 3240.5;
      const num = parseFloat(amountA) || 0;
      const converted = (num * rate).toFixed(swapped ? 4 : 2);
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between">
            <span className={`text-[11px] font-semibold ${tc.textPrimary}`}>Instant Swap ({headerPill})</span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>1 ETH ≈ $3,240.50</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`flex-1 flex items-center justify-between px-2.5 py-1.5 border ${tc.inputBg} ${tc.buttonRadius}`}>
              <input
                type="number"
                value={amountA}
                onChange={(e) => setAmountA(e.target.value)}
                className="w-16 text-xs font-mono bg-transparent focus:outline-none"
              />
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                {swapped ? 'USDC' : 'ETH'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSwapped(!swapped)}
              className={`p-2 border ${tc.surfaceSubtle} ${tc.buttonRadius} hover:${tc.accentBorder} transition cursor-pointer`}
              title="Flip currencies"
            >
              <Repeat className={`w-3.5 h-3.5 ${tc.accentText}`} />
            </button>
            <div className={`flex-1 flex items-center justify-between px-2.5 py-1.5 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
              <span className={`text-xs font-mono truncate ${tc.textPrimary}`}>{converted}</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                {swapped ? 'ETH' : 'USDC'}
              </span>
            </div>
          </div>
        </div>
      );
    }

    // 7: Date Range Picker
    case 7:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Calendar className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Nov {dateStart} – Nov {dateEnd}
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${tc.accentSoft}`}>
              {Math.max(1, dateEnd - dateStart)} nights
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].map((d) => {
              const isEdge = d === dateStart || d === dateEnd;
              const inRange = d > dateStart && d < dateEnd;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    if (d < dateStart) setDateStart(d);
                    else if (d > dateStart && d !== dateEnd) setDateEnd(d);
                    else setDateStart(d);
                  }}
                  className={`py-1 text-[11px] font-mono rounded transition cursor-pointer ${
                    isEdge
                      ? `${tc.accentBg} text-white font-bold`
                      : inRange
                      ? tc.accentSoft
                      : `${tc.textSecondary} hover:bg-zinc-500/10`
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      );

    // 8: Color Swatch Picker
    case 8: {
      const palette = ['#6366F1', '#10B981', '#F43F5E', '#F59E0B', '#8B5CF6', '#06B6D4', '#EC4899', '#3B82F6'];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2.5`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Palette className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Brand Token • {headerPill}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: colorHex }} />
              <input
                type="text"
                value={colorHex}
                onChange={(e) => setColorHex(e.target.value)}
                className={`w-20 px-1.5 py-0.5 text-[11px] font-mono border ${tc.inputBg} rounded`}
              />
            </div>
          </div>
          <div className="flex items-center justify-between gap-1.5">
            {palette.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setColorHex(hex)}
                style={{ backgroundColor: hex }}
                className={`h-6 flex-1 rounded-md transition-transform cursor-pointer ${
                  colorHex.toUpperCase() === hex ? 'scale-110 ring-2 ring-white shadow' : 'opacity-80 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </div>
      );
    }

    // 9: Credit Card Checkout Input
    case 9:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <CreditCard className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Card Details ({headerPill})
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-400">
              VISA ••{cardNum.slice(-4)}
            </span>
          </div>
          <div className={`grid grid-cols-12 border ${tc.inputBg} ${tc.buttonRadius} overflow-hidden divide-x divide-zinc-700/40`}>
            <input
              type="text"
              value={cardNum}
              onChange={(e) => setCardNum(e.target.value)}
              placeholder="Card number"
              className="col-span-7 px-2.5 py-2 text-xs font-mono bg-transparent focus:outline-none"
            />
            <input
              type="text"
              value={cardExp}
              onChange={(e) => setCardExp(e.target.value)}
              placeholder="MM/YY"
              className="col-span-3 px-2 py-2 text-xs font-mono text-center bg-transparent focus:outline-none"
            />
            <input
              type="text"
              value={cardCvc}
              onChange={(e) => setCardCvc(e.target.value)}
              placeholder="CVC"
              className="col-span-2 px-2 py-2 text-xs font-mono text-center bg-transparent focus:outline-none"
            />
          </div>
        </div>
      );

    // 10: Phone Country Input
    case 10: {
      const countries = [
        { code: 'US', dial: '+1', flag: '🇺🇸' },
        { code: 'UK', dial: '+44', flag: '🇬🇧' },
        { code: 'LK', dial: '+94', flag: '🇱🇰' },
        { code: 'DE', dial: '+49', flag: '🇩🇪' }
      ];
      const activeC = countries[countryIdx];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold ${tc.textPrimary}`}>SMS Verification Phone • {headerPill}</span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>{activeC.code} {activeC.dial}</span>
          </div>
          <div className={`flex items-center border ${tc.inputBg} ${tc.buttonRadius} overflow-hidden`}>
            <button
              type="button"
              onClick={() => setCountryIdx((countryIdx + 1) % countries.length)}
              className={`flex items-center gap-1 px-2.5 py-2 text-xs border-r ${tc.surfaceSubtle} cursor-pointer`}
            >
              <span>{activeC.flag}</span>
              <span className="font-mono text-[11px]">{activeC.dial}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
            <input
              type="tel"
              value={phoneNum}
              onChange={(e) => setPhoneNum(e.target.value)}
              className="flex-1 px-3 py-2 text-xs font-mono bg-transparent focus:outline-none"
            />
          </div>
        </div>
      );
    }

    // 11: Password Strength Meter
    case 11: {
      const hasUpper = /[A-Z]/.test(pwd);
      const hasNum = /[0-9]/.test(pwd);
      const hasSym = /[^A-Za-z0-9]/.test(pwd);
      const isLong = pwd.length >= 10;
      const score = [hasUpper, hasNum, hasSym, isLong].filter(Boolean).length;
      const barColors = ['bg-rose-500', 'bg-amber-500', 'bg-cyan-500', 'bg-emerald-500'];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className={`flex items-center border ${tc.inputBg} ${tc.buttonRadius} px-2.5 py-1.5`}>
            <Lock className={`w-3.5 h-3.5 mr-2 ${tc.accentText}`} />
            <input
              type={showPwd ? 'text' : 'password'}
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              className="flex-1 text-xs font-mono bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className={`p-1 ${tc.textMuted} hover:${tc.textPrimary} cursor-pointer`}
            >
              {showPwd ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx < score ? barColors[score - 1] : 'bg-zinc-700/30'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px]">
            <span className={tc.textMuted}>Entropy: {score * 25}% ({headerPill})</span>
            <span className={score >= 3 ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
              {score === 4 ? 'Strong ✓' : score >= 2 ? 'Good' : 'Weak'}
            </span>
          </div>
        </div>
      );
    }

    // 12: Inline Editable Field
    case 12:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-1.5`}>
          <span className={`text-[10px] uppercase tracking-wider font-mono ${tc.textMuted}`}>
            Click to inline edit • {headerPill}
          </span>
          {editing ? (
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                autoFocus
                value={inlineVal}
                onChange={(e) => setInlineVal(e.target.value)}
                className={`flex-1 px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
              />
              <button
                type="button"
                onClick={() => setEditing(false)}
                className={`p-1.5 text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div
              onClick={() => setEditing(true)}
              className={`group flex items-center justify-between px-2.5 py-1.5 border border-transparent hover:${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer transition`}
            >
              <span className={`text-xs font-medium truncate ${tc.textPrimary}`}>{inlineVal}</span>
              <Edit3 className={`w-3.5 h-3.5 ${tc.accentText} opacity-70 group-hover:opacity-100`} />
            </div>
          )}
        </div>
      );

    // 13: Rich Text Mini-Toolbar
    case 13: {
      const toggleFmt = (f: string) =>
        setFormats((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));
      return (
        <div className={`w-full ${tc.buttonRadius} ${wrapperMod} overflow-hidden`}>
          <div className={`flex items-center justify-between px-2.5 py-1.5 border-b ${tc.surfaceSubtle}`}>
            <div className="flex items-center gap-1">
              {[
                { id: 'bold', icon: Bold },
                { id: 'italic', icon: Italic },
                { id: 'link', icon: Link2 },
                { id: 'list', icon: List }
              ].map((btn) => {
                const Icon = btn.icon;
                const on = formats.includes(btn.id);
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => toggleFmt(btn.id)}
                    className={`p-1 rounded transition cursor-pointer ${
                      on ? `${tc.accentBg} text-white` : `${tc.textSecondary} hover:bg-zinc-500/10`
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                );
              })}
            </div>
            <span className={`text-[10px] font-mono ${tc.textMuted}`}>{headerPill}</span>
          </div>
          <textarea
            rows={2}
            value={richText}
            onChange={(e) => setRichText(e.target.value)}
            className={`w-full px-3 py-2 text-xs bg-transparent focus:outline-none resize-none ${
              formats.includes('bold') ? 'font-bold' : ''
            } ${formats.includes('italic') ? 'italic' : ''} ${tc.textPrimary}`}
          />
        </div>
      );
    }

    // 14: Mention Autocomplete Input
    case 14: {
      const team = ['@nimuthu', '@sara_ux', '@alex_dev', '@rakkora_ai'];
      const matches = team.filter((u) => u.includes(mentionQuery.toLowerCase()));
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className={`flex items-center gap-1.5 px-2.5 py-1.5 border ${tc.inputBg} ${tc.buttonRadius}`}>
            <AtSign className={`w-3.5 h-3.5 ${tc.accentText}`} />
            <span className={`px-1.5 py-0.5 text-[11px] font-mono rounded ${tc.accentSoft}`}>{pickedUser}</span>
            <input
              type="text"
              value={mentionQuery}
              onChange={(e) => setMentionQuery(e.target.value)}
              placeholder="filter handle..."
              className="flex-1 text-xs bg-transparent focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {(matches.length ? matches : team).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setPickedUser(u)}
                className={`px-2 py-0.5 text-[11px] font-mono rounded border transition cursor-pointer ${
                  pickedUser === u ? `${tc.accentBg} text-white border-transparent` : tc.surfaceSubtle
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 15: Schedule Time Slot Picker
    case 15: {
      const slots = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Clock className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Select Slot ({headerPill})
            </span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>UTC+5:30</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {slots.map((s, idx) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlotIdx(idx)}
                className={`py-1.5 px-2 text-[11px] font-mono ${tc.buttonRadius} border transition cursor-pointer ${
                  slotIdx === idx
                    ? `${tc.accentBg} text-white border-transparent font-semibold`
                    : `${tc.surfaceSubtle} ${tc.textSecondary}`
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 16: Toggle Switch Card
    case 16:
      return (
        <div
          onClick={() => setToggleOn(!toggleOn)}
          className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-3 cursor-pointer select-none`}
        >
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-semibold ${tc.textPrimary}`}>Edge Caching & WAF</span>
              <span className={`px-1.5 py-0.2 text-[9px] font-mono rounded border ${tc.accentSoft}`}>
                {headerPill}
              </span>
            </div>
            <p className={`text-[11px] ${tc.textMuted}`}>
              {toggleOn ? 'Active across 310 global PoPs' : 'Bypassed — origin direct mode'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={toggleOn}
            className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
              toggleOn ? tc.accentBg : 'bg-zinc-700'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                toggleOn ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      );

    // 17: Segmented Radio Pill
    case 17: {
      const plans = [
        { label: 'Monthly', sub: '$29/mo' },
        { label: 'Annual', sub: '$24/mo (-20%)' },
        { label: 'Enterprise', sub: 'Custom SLA' }
      ];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-[11px]">
            <span className={`font-semibold ${tc.textPrimary}`}>Billing Cadence • {headerPill}</span>
            <span className={`font-mono ${tc.accentText}`}>{plans[segIdx].sub}</span>
          </div>
          <div className={`grid grid-cols-3 p-1 border ${tc.surfaceSubtle} ${tc.buttonRadius} gap-1`}>
            {plans.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setSegIdx(idx)}
                className={`py-1.5 text-xs font-medium ${tc.buttonRadius} transition cursor-pointer ${
                  segIdx === idx ? `${tc.accentBg} text-white shadow` : tc.textSecondary
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 18: Stepper Quantity Counter
    case 18:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <div>
            <span className={`block text-xs font-semibold ${tc.textPrimary}`}>Dedicated GPU Nodes</span>
            <span className={`text-[11px] font-mono ${tc.textMuted}`}>
              ${qty * 120}/mo • {headerPill}
            </span>
          </div>
          <div className={`inline-flex items-center border ${tc.surfaceSubtle} ${tc.buttonRadius} overflow-hidden`}>
            <button
              type="button"
              onClick={() => setQty(Math.max(1, qty - 1))}
              className={`p-2 hover:bg-zinc-500/15 ${tc.textPrimary} cursor-pointer`}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className={`px-3.5 text-xs font-mono font-bold ${tc.textPrimary}`}>{qty}</span>
            <button
              type="button"
              onClick={() => setQty(qty + 1)}
              className={`p-2 text-white ${tc.accentBg} ${tc.accentHover} cursor-pointer`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      );

    // 19: API Key Masked Input
    case 19: {
      const secret = `nv_live_${component.codeId.replace('-', '_')}_99xK2mP8qL`;
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-1.5`}>
          <div className="flex items-center justify-between text-[11px]">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <KeyRound className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Secret Key ({headerPill})
            </span>
            <span className="text-[10px] font-mono text-emerald-400">Read/Write Scope</span>
          </div>
          <div className={`flex items-center gap-1.5 px-2.5 py-1.5 border ${tc.inputBg} ${tc.buttonRadius}`}>
            <code className="flex-1 text-xs font-mono truncate">
              {masked ? `nv_live_••••••••••••••••••${secret.slice(-4)}` : secret}
            </code>
            <button
              type="button"
              onClick={() => setMasked(!masked)}
              className={`p-1 ${tc.textMuted} hover:${tc.textPrimary} cursor-pointer`}
              title="Toggle Reveal"
            >
              {masked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              }}
              className={`px-2 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      );
    }

    // 20: Command Search Bar
    case 20:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className={`flex items-center gap-2 px-3 py-2 border ${tc.inputBg} ${tc.buttonRadius}`}>
            <Search className={`w-3.5 h-3.5 ${tc.accentText}`} />
            <input
              type="text"
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
              placeholder={`Search ${component.codeId} actions...`}
              className="flex-1 text-xs bg-transparent focus:outline-none"
            />
            <kbd className={`px-1.5 py-0.5 text-[10px] font-mono rounded border ${tc.surfaceSubtle}`}>⌘K</kbd>
          </div>
          <div className="flex items-center gap-1.5 text-[10px]">
            <span className={tc.textMuted}>Filters:</span>
            {['Components', 'Tokens', headerPill].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setCmdQuery(f)}
                className={`px-2 py-0.5 rounded border ${tc.accentSoft} cursor-pointer`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      );

    // 21: Dimension-Locked Dropzone
    case 21: {
      const validRatio = selectedIdx % 2 === 0;
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Maximize2 className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Strict {16}:{9} Aspect Lock
            </span>
            <span
              className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${
                validRatio ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
              }`}
            >
              {validRatio ? '1920×1080 VALID' : '1080×1080 REJECTED'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSelectedIdx(0)}
              className={`flex-1 py-1.5 text-[11px] font-mono border ${tc.buttonRadius} cursor-pointer ${
                validRatio ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
              }`}
            >
              Test 1920×1080 ✓
            </button>
            <button
              type="button"
              onClick={() => setSelectedIdx(1)}
              className={`flex-1 py-1.5 text-[11px] font-mono border ${tc.buttonRadius} cursor-pointer ${
                !validRatio ? 'border-rose-500 bg-rose-500/15 text-rose-300' : tc.surfaceSubtle
              }`}
            >
              Test 1080×1080 ✕
            </button>
          </div>
        </div>
      );
    }

    // 22: Multi-File Upload Queue
    case 22:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold ${tc.textPrimary}`}>Upload Queue • {headerPill}</span>
            <button
              type="button"
              onClick={() =>
                setFiles((prev) =>
                  prev.map((f) => ({ ...f, progress: f.progress >= 100 ? 35 : Math.min(100, f.progress + 25) }))
                )
              }
              className={`text-[10px] font-mono underline ${tc.accentText} cursor-pointer`}
            >
              Step Progress +25%
            </button>
          </div>
          <div className="space-y-1.5">
            {files.map((f, i) => (
              <div key={i} className={`p-2 rounded border ${tc.surfaceSubtle} space-y-1`}>
                <div className="flex justify-between text-[11px]">
                  <span className={`font-mono truncate ${tc.textPrimary}`}>{f.name}</span>
                  <span className={`font-mono ${f.progress === 100 ? 'text-emerald-400' : tc.accentText}`}>
                    {f.progress}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-700/40 overflow-hidden">
                  <div
                    style={{ width: `${f.progress}%` }}
                    className={`h-full transition-all ${f.progress === 100 ? 'bg-emerald-500' : tc.accentBg}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    // 23: Markdown Live Editor
    case 23:
    default:
      return (
        <div className={`w-full ${tc.buttonRadius} ${wrapperMod} overflow-hidden`}>
          <div className={`flex items-center justify-between px-3 py-1.5 border-b ${tc.surfaceSubtle}`}>
            <div className="flex items-center gap-1">
              {(['write', 'preview'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMdTab(tab)}
                  className={`px-2 py-0.5 text-[11px] font-medium rounded capitalize cursor-pointer ${
                    mdTab === tab ? `${tc.accentBg} text-white` : tc.textSecondary
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className={`text-[10px] font-mono ${tc.textMuted}`}>MDX • {headerPill}</span>
          </div>
          {mdTab === 'write' ? (
            <textarea
              rows={2}
              value={mdSource}
              onChange={(e) => setMdSource(e.target.value)}
              className={`w-full px-3 py-2 text-xs font-mono bg-transparent focus:outline-none resize-none ${tc.textPrimary}`}
            />
          ) : (
            <div className={`px-3 py-2 text-xs space-y-1 ${tc.textPrimary}`}>
              <div className="font-bold text-indigo-400">{mdSource.split('\n')[0]?.replace(/^#+\s*/, '')}</div>
              <p className={`text-[11px] ${tc.textSecondary}`}>{mdSource.split('\n').slice(1).join(' • ')}</p>
            </div>
          )}
        </div>
      );
  }
};

/* ============================================================================
 * 2. BUTTONS & ACTIONS RENDERER (20 Archetypes × 10 Variants = 200 Components)
 * ========================================================================== */
const ButtonsArchetypeRenderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const isLight = settings.theme === 'light';
  const { wrapperMod, headerPill, v } = getVariantDecor(component, tc, isLight);
  const arch = component.archetypeIndex; // 0..19

  const [count, setCount] = useState(12 + v * 3);
  const [openMenu, setOpenMenu] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(0);
  const [loadingState, setLoadingState] = useState<'idle' | 'loading' | 'done'>('idle');
  const [copied, setCopied] = useState(false);
  const [fabOpen, setFabOpen] = useState(v % 2 === 0);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [holdPct, setHoldPct] = useState(0);
  const [bookmarked, setBookmarked] = useState(v % 2 === 1);
  const [morphed, setMorphed] = useState(false);
  const [activeGroupIdx, setActiveGroupIdx] = useState(v % 3);
  const [recording, setRecording] = useState(false);
  const [dlPct, setDlPct] = useState(0);
  const [themeIdx, setThemeIdx] = useState(v % 3);
  const [pushed, setPushed] = useState(false);
  const [slideVal, setSlideVal] = useState(0);

  switch (arch) {
    // 0: Primary CTA Button
    case 0:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-3`}>
          <div className="space-y-0.5">
            <span className={`text-xs font-semibold block ${tc.textPrimary}`}>{headerPill} CTA</span>
            <span className={`text-[10px] font-mono ${tc.textMuted}`}>{component.codeId} • {count} clicks</span>
          </div>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className={`group inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} shadow-md transition-all active:scale-95 cursor-pointer`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Deploy {component.variant.id.toUpperCase()}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      );

    // 1: Split Action Dropdown
    case 1: {
      const opts = ['Production Deploy', 'Staging Preview', 'Dry-Run Canary'];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between">
            <span className={`text-[11px] font-mono ${tc.textMuted}`}>{headerPill} Split Trigger</span>
            <div className="inline-flex rounded-lg overflow-hidden shadow-sm">
              <button
                type="button"
                onClick={() => setCount(count + 1)}
                className={`px-3 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} cursor-pointer`}
              >
                {opts[selectedOpt]} ({count})
              </button>
              <button
                type="button"
                onClick={() => setOpenMenu(!openMenu)}
                className={`px-2 py-1.5 text-white border-l border-white/20 ${tc.accentBg} ${tc.accentHover} cursor-pointer`}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          {openMenu && (
            <div className={`grid grid-cols-3 gap-1 p-1 rounded border ${tc.surfaceSubtle}`}>
              {opts.map((o, i) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => {
                    setSelectedOpt(i);
                    setOpenMenu(false);
                  }}
                  className={`px-2 py-1 text-[10px] font-medium rounded truncate cursor-pointer ${
                    selectedOpt === i ? `${tc.accentBg} text-white` : tc.textSecondary
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          )}
        </div>
      );
    }

    // 2: Async Loading Button
    case 2:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-medium ${tc.textSecondary}`}>State: {loadingState.toUpperCase()}</span>
          <button
            type="button"
            disabled={loadingState === 'loading'}
            onClick={() => {
              setLoadingState('loading');
              setTimeout(() => setLoadingState('done'), 700);
              setTimeout(() => setLoadingState('idle'), 2000);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${tc.buttonRadius} transition cursor-pointer ${
              loadingState === 'done' ? 'bg-emerald-600' : `${tc.accentBg} ${tc.accentHover}`
            }`}
          >
            {loadingState === 'loading' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            {loadingState === 'done' && <Check className="w-3.5 h-3.5" />}
            <span>
              {loadingState === 'idle'
                ? `Sync ${headerPill}`
                : loadingState === 'loading'
                ? 'Compiling...'
                : 'Synced ✓'}
            </span>
          </button>
        </div>
      );

    // 3: Copy to Clipboard Pill
    case 3: {
      const cmd = `npx nvault add ${component.codeId.toLowerCase()}`;
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-2`}>
          <code className={`text-xs font-mono truncate px-2 py-1 rounded ${tc.surfaceSubtle} ${tc.textPrimary}`}>
            $ {cmd}
          </code>
          <button
            type="button"
            onClick={() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} border transition cursor-pointer ${
              copied ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : `${tc.accentSoft}`
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy CLI'}</span>
          </button>
        </div>
      );
    }

    // 4: Floating Action Trigger
    case 4:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-medium ${tc.textPrimary}`}>Speed Dial • {headerPill}</span>
          <div className="flex items-center gap-1.5">
            {fabOpen &&
              [ Upload, Share2, Sparkles ].map((Icon, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCount(count + 1)}
                  className={`p-2 rounded-full border ${tc.surfaceSubtle} ${tc.accentText} hover:scale-105 transition cursor-pointer`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            <button
              type="button"
              onClick={() => setFabOpen(!fabOpen)}
              className={`p-2.5 rounded-full text-white ${tc.accentBg} shadow-lg transition-transform cursor-pointer ${
                fabOpen ? 'rotate-45' : ''
              }`}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      );

    // 5: Social OAuth Button
    case 5: {
      const providers = ['GitHub Enterprise', 'Google Workspace', 'GitLab SSO', 'Passkey WebAuthn'];
      const prov = providers[v % providers.length];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod}`}>
          <button
            type="button"
            onClick={() => {
              setOauthLoading(true);
              setTimeout(() => setOauthLoading(false), 800);
            }}
            className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold border ${tc.surfaceSubtle} ${tc.buttonRadius} hover:${tc.accentBorder} transition cursor-pointer`}
          >
            <span className="flex items-center gap-2">
              <Globe className={`w-4 h-4 ${tc.accentText}`} />
              <span className={tc.textPrimary}>Continue with {prov}</span>
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${tc.accentSoft}`}>
              {oauthLoading ? 'Handshaking...' : headerPill}
            </span>
          </button>
        </div>
      );
    }

    // 6: Keyboard Shortcut Button
    case 6:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs ${tc.textSecondary}`}>Hotkey Trigger ({count})</span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 text-xs font-medium border ${tc.surfaceSubtle} ${tc.buttonRadius} hover:${tc.accentBorder} transition cursor-pointer`}
          >
            <span className={tc.textPrimary}>Run Diagnostics</span>
            <kbd className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${tc.accentSoft}`}>⌘ ⇧ {v}</kbd>
          </button>
        </div>
      );

    // 7: Magnetic Shine Button
    case 7:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-mono ${tc.textMuted}`}>{headerPill} Shimmer</span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className={`relative overflow-hidden inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 ${tc.buttonRadius} shadow-lg hover:brightness-110 active:scale-95 transition cursor-pointer`}
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Generate UI ({count})</span>
          </button>
        </div>
      );

    // 8: Destructive Hold Button
    case 8:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs">
            <span className="text-rose-400 font-semibold flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Safety Lock ({holdPct}%)
            </span>
            <button
              type="button"
              onClick={() => setHoldPct(holdPct >= 100 ? 0 : Math.min(100, holdPct + 35))}
              className="relative overflow-hidden px-3 py-1.5 text-xs font-semibold rounded-md border border-rose-500/50 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 cursor-pointer"
            >
              <span>{holdPct >= 100 ? 'Purged ✓ (Reset)' : 'Click/Hold to Purge'}</span>
            </button>
          </div>
          <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
            <div style={{ width: `${holdPct}%` }} className="h-full bg-rose-500 transition-all" />
          </div>
        </div>
      );

    // 9: Toggle Bookmark Button
    case 9:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-medium ${tc.textPrimary}`}>Save to Vault • {headerPill}</span>
          <button
            type="button"
            onClick={() => {
              setBookmarked(!bookmarked);
              setCount(bookmarked ? count - 1 : count + 1);
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold ${tc.buttonRadius} border transition cursor-pointer ${
              bookmarked ? `${tc.accentBg} text-white border-transparent` : `${tc.surfaceSubtle} ${tc.textPrimary}`
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
            <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
            <span className="px-1.5 py-0.2 text-[10px] font-mono rounded bg-black/20">{count}</span>
          </button>
        </div>
      );

    // 10: Icon Morph Action
    case 10:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs ${tc.textSecondary}`}>State Morph: {morphed ? 'Running' : 'Paused'}</span>
          <button
            type="button"
            onClick={() => setMorphed(!morphed)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${tc.buttonRadius} transition-all cursor-pointer ${
              morphed ? 'bg-amber-600' : tc.accentBg
            }`}
          >
            {morphed ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{morphed ? 'Pause Pipeline' : 'Start Pipeline'}</span>
          </button>
        </div>
      );

    // 11: Multi-Action Button Group
    case 11: {
      const items = ['Code', 'Preview', 'AST', 'Tokens'];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-[11px] font-mono ${tc.textMuted}`}>{headerPill}</span>
          <div className={`inline-flex border ${tc.surfaceSubtle} ${tc.buttonRadius} overflow-hidden divide-x divide-zinc-700/40`}>
            {items.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveGroupIdx(idx)}
                className={`px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  activeGroupIdx === idx ? `${tc.accentBg} text-white` : tc.textSecondary
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 12: Voice Record Trigger
    case 12:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${recording ? 'bg-rose-500 animate-ping' : 'bg-zinc-500'}`} />
            <span className={`text-xs font-mono ${tc.textPrimary}`}>
              {recording ? '00:14 • Recording WAV...' : 'Voice Memo Ready'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setRecording(!recording)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} text-white transition cursor-pointer ${
              recording ? 'bg-rose-600' : tc.accentBg
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>{recording ? 'Stop' : 'Record'}</span>
          </button>
        </div>
      );

    // 13: Download Progress Button
    case 13:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-3`}>
          <div className="space-y-0.5">
            <span className={`text-xs font-semibold block ${tc.textPrimary}`}>nvault-sdk-v{v + 1}.tar.gz</span>
            <span className={`text-[10px] font-mono ${tc.textMuted}`}>{dlPct}% downloaded</span>
          </div>
          <button
            type="button"
            onClick={() => setDlPct(dlPct >= 100 ? 0 : Math.min(100, dlPct + 50))}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{dlPct === 0 ? 'Download' : dlPct < 100 ? `${dlPct}%...` : 'Complete ✓'}</span>
          </button>
        </div>
      );

    // 14: Theme Switcher Pill
    case 14: {
      const modes = [
        { label: 'Light', icon: Sun },
        { label: 'Dark', icon: Moon },
        { label: 'System', icon: Compass }
      ];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-medium ${tc.textPrimary}`}>{headerPill} Mode</span>
          <div className={`inline-flex p-1 rounded-full border ${tc.surfaceSubtle}`}>
            {modes.map((m, idx) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setThemeIdx(idx)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded-full transition cursor-pointer ${
                    themeIdx === idx ? `${tc.accentBg} text-white` : tc.textSecondary
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 15: Gradient Border Button
    case 15:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-mono ${tc.textMuted}`}>Aurora Ring • {component.codeId}</span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className="p-[1.5px] rounded-xl bg-gradient-to-r from-indigo-500 via-rose-500 to-cyan-500 cursor-pointer active:scale-95 transition-transform"
          >
            <span className={`block px-3.5 py-1.5 text-xs font-semibold rounded-[10px] ${tc.cardBg} ${tc.textPrimary}`}>
              Launch Studio ({count})
            </span>
          </button>
        </div>
      );

    // 16: 3D Tactile Push Button
    case 16:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-medium ${tc.textPrimary}`}>Mechanical Key • {headerPill}</span>
          <button
            type="button"
            onClick={() => {
              setPushed(!pushed);
              setCount(count + 1);
            }}
            className={`px-4 py-2 text-xs font-bold text-white ${tc.accentBg} rounded-lg border-b-4 border-indigo-900 active:border-b-0 active:translate-y-1 transition-all cursor-pointer`}
          >
            PUSH #{count}
          </button>
        </div>
      );

    // 17: Badge Counter Action
    case 17:
      return (
        <div className={`w-full p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs ${tc.textSecondary}`}>Live Queue Notifications</span>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className={`relative inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
          >
            <Bell className={`w-3.5 h-3.5 ${tc.accentText}`} />
            <span className={tc.textPrimary}>Inbox</span>
            <span className={`px-1.5 py-0.2 text-[10px] font-mono font-bold text-white rounded-full ${tc.accentBg}`}>
              {count}
            </span>
          </button>
        </div>
      );

    // 18: Slide-to-Confirm Button
    case 18:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-1.5`}>
          <div className="flex justify-between text-[11px]">
            <span className={`font-semibold ${tc.textPrimary}`}>Slide to Authorize ({headerPill})</span>
            <span className={`font-mono ${slideVal >= 90 ? 'text-emerald-400' : tc.textMuted}`}>
              {slideVal >= 90 ? 'AUTHORIZED ✓' : `${slideVal}%`}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={slideVal}
            onChange={(e) => setSlideVal(Number(e.target.value))}
            className="w-full h-2 accent-indigo-500 cursor-pointer"
          />
        </div>
      );

    // 19: Command Launcher Button
    case 19:
    default:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod}`}>
          <button
            type="button"
            onClick={() => setCount(count + 1)}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs border ${tc.inputBg} ${tc.buttonRadius} hover:${tc.accentBorder} transition cursor-pointer`}
          >
            <span className="flex items-center gap-2">
              <Command className={`w-3.5 h-3.5 ${tc.accentText}`} />
              <span className={tc.textSecondary}>Type a command or search ({count})...</span>
            </span>
            <kbd className={`px-1.5 py-0.5 text-[10px] font-mono rounded ${tc.accentSoft}`}>⌘K</kbd>
          </button>
        </div>
      );
  }
};

/* ============================================================================
 * 3. NAVIGATION & MENUS RENDERER (20 Archetypes × 10 Variants = 200 Components)
 * ========================================================================== */
const NavigationArchetypeRenderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const isLight = settings.theme === 'light';
  const { wrapperMod, headerPill, v } = getVariantDecor(component, tc, isLight);
  const arch = component.archetypeIndex; // 0..19

  const [activeNav, setActiveNav] = useState(v % 4);
  const [collapsed, setCollapsed] = useState(false);
  const [pageIdx, setPageIdx] = useState((v % 5) + 1);
  const [treeOpen, setTreeOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(true);

  switch (arch) {
    // 0: Responsive Top Navbar
    case 0: {
      const links = ['Products', 'Primitives', 'Themes', 'Docs'];
      return (
        <nav className={`w-full px-3 py-2.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-2`}>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${tc.accentBg}`} />
            <span className={`text-xs font-bold tracking-tight ${tc.textPrimary}`}>NvAULT</span>
          </div>
          <div className="flex items-center gap-1">
            {links.map((l, i) => (
              <button
                key={l}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`px-2 py-1 text-[11px] font-medium ${tc.buttonRadius} transition cursor-pointer ${
                  activeNav === i ? `${tc.accentSoft} font-semibold` : tc.textSecondary
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </nav>
      );
    }

    // 1: Collapsible App Sidebar
    case 1: {
      const items = [
        { label: 'Overview', icon: Home },
        { label: 'Components', icon: Layers },
        { label: 'Settings', icon: Settings }
      ];
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-2`}>
          <div className="flex items-center gap-1.5 flex-1">
            {items.map((it, idx) => {
              const Icon = it.icon;
              return (
                <button
                  key={it.label}
                  type="button"
                  onClick={() => setActiveNav(idx)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs ${tc.buttonRadius} transition cursor-pointer ${
                    activeNav === idx ? `${tc.accentBg} text-white` : tc.textSecondary
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  {!collapsed && <span className="text-[11px] truncate">{it.label}</span>}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className={`px-2 py-1 text-[10px] font-mono border ${tc.surfaceSubtle} rounded cursor-pointer`}
          >
            {collapsed ? 'Expand →' : '← Collapse'}
          </button>
        </div>
      );
    }

    // 2: Mobile Bottom Tab Bar
    case 2: {
      const tabs = [
        { label: 'Home', icon: Home },
        { label: 'Explore', icon: Compass },
        { label: 'Alerts', icon: Bell },
        { label: 'Profile', icon: User }
      ];
      return (
        <div className={`w-full px-3 py-2 ${tc.buttonRadius} ${wrapperMod} grid grid-cols-4 gap-1`}>
          {tabs.map((t, i) => {
            const Icon = t.icon;
            const on = activeNav === i;
            return (
              <button
                key={t.label}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`flex flex-col items-center py-1 rounded-lg transition cursor-pointer ${
                  on ? tc.accentText : tc.textMuted
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium mt-0.5">{t.label}</span>
              </button>
            );
          })}
        </div>
      );
    }

    // 3: Breadcrumb Trail
    case 3: {
      const crumbs = ['Workspace', 'Design System', headerPill, component.codeId];
      return (
        <nav aria-label="Breadcrumb" className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center flex-wrap gap-1 text-xs`}>
          {crumbs.map((c, idx) => (
            <React.Fragment key={c}>
              {idx > 0 && <ChevronRight className={`w-3 h-3 ${tc.textMuted}`} />}
              <button
                type="button"
                onClick={() => setActiveNav(idx)}
                className={`px-1.5 py-0.5 rounded transition cursor-pointer ${
                  activeNav === idx ? `${tc.accentSoft} font-semibold` : tc.textSecondary
                }`}
              >
                {c}
              </button>
            </React.Fragment>
          ))}
        </nav>
      );
    }

    // 4: Mega Menu Popover
    case 4: {
      const cols = [
        { title: 'UI Primitives', desc: '640 inputs & navs' },
        { title: 'Data & Charts', desc: '360 tables & sparklines' },
        { title: 'AI & Marketing', desc: '440 chat & hero blocks' }
      ];
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between text-xs px-1">
            <span className={`font-semibold ${tc.textPrimary}`}>Mega Catalog • {headerPill}</span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>3 Suites</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {cols.map((c, i) => (
              <button
                key={c.title}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`p-2 text-left rounded-lg border transition cursor-pointer ${
                  activeNav === i ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
                }`}
              >
                <div className={`text-[11px] font-semibold truncate ${tc.textPrimary}`}>{c.title}</div>
                <div className={`text-[9px] truncate ${tc.textMuted}`}>{c.desc}</div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 5: Cursor Pagination Bar
    case 5:
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-[11px] font-mono ${tc.textMuted}`}>Page {pageIdx} of 10</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPageIdx(p)}
                className={`w-7 h-7 text-xs font-mono ${tc.buttonRadius} border transition cursor-pointer ${
                  pageIdx === p ? `${tc.accentBg} text-white border-transparent` : `${tc.surfaceSubtle} ${tc.textSecondary}`
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      );

    // 6: Command Palette (⌘K)
    case 6: {
      const actions = ['Jump to Batch 025', 'Toggle Dark/Light Theme', 'Copy Component TSX'];
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} space-y-1.5`}>
          <div className={`flex items-center justify-between px-2.5 py-1 text-[11px] border-b ${tc.surfaceSubtle}`}>
            <span className={`font-mono ${tc.accentText}`}>⌘K Command Palette • {headerPill}</span>
            <span className={tc.textMuted}>ESC</span>
          </div>
          <div className="space-y-1">
            {actions.map((a, i) => (
              <button
                key={a}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`w-full flex items-center justify-between px-2.5 py-1 text-xs rounded transition cursor-pointer ${
                  activeNav === i ? `${tc.accentBg} text-white` : `${tc.textSecondary} hover:bg-zinc-500/10`
                }`}
              >
                <span>{a}</span>
                <span className="text-[10px] font-mono opacity-75">↵</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 7: Multi-Step Wizard Header
    case 7: {
      const steps = ['1. Schema', '2. Tokens', '3. Preview', '4. Ship'];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="grid grid-cols-4 gap-1.5">
            {steps.map((s, idx) => {
              const done = idx <= activeNav;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setActiveNav(idx)}
                  className={`py-1.5 px-2 text-[10px] font-semibold ${tc.buttonRadius} border transition cursor-pointer ${
                    done ? `${tc.accentBg} text-white border-transparent` : `${tc.surfaceSubtle} ${tc.textMuted}`
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 8: Vertical Settings Tabs
    case 8: {
      const tabs = ['General', 'Security', 'Billing'];
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} grid grid-cols-12 gap-2 items-center`}>
          <div className="col-span-5 flex flex-col gap-1">
            {tabs.map((t, i) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`px-2.5 py-1 text-left text-xs rounded transition cursor-pointer ${
                  activeNav === i ? `${tc.accentBg} text-white font-semibold` : tc.textSecondary
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className={`col-span-7 p-2.5 rounded border ${tc.surfaceSubtle} text-xs`}>
            <div className={`font-semibold ${tc.textPrimary}`}>{tabs[activeNav % 3]} Config</div>
            <div className={`text-[10px] ${tc.textMuted}`}>{component.codeId} • {headerPill}</div>
          </div>
        </div>
      );
    }

    // 9: Floating MacOS Dock
    case 9: {
      const icons = [Home, Terminal, Compass, Layers, Sparkles, Settings];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-center gap-2`}>
          {icons.map((Icon, idx) => {
            const active = activeNav === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveNav(idx)}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  active ? `${tc.accentBg} text-white -translate-y-1 scale-110 shadow-lg` : `${tc.surfaceSubtle} ${tc.textSecondary} hover:scale-105`
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      );
    }

    // 10: Contextual Action Bar
    case 10:
      return (
        <div className={`w-full px-3 py-2.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
            <span className={`px-1.5 py-0.5 text-[10px] font-mono rounded text-white ${tc.accentBg}`}>
              {pageIdx}
            </span>
            selected
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPageIdx(pageIdx + 1)}
              className={`px-2.5 py-1 text-[11px] font-medium border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
            >
              Duplicate
            </button>
            <button
              type="button"
              onClick={() => setPageIdx(1)}
              className="px-2.5 py-1 text-[11px] font-medium rounded bg-rose-500/20 text-rose-300 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      );

    // 11: Workspace Switcher Menu
    case 11: {
      const orgs = ['Rakkora Core', 'NvAULT Enterprise', 'Design Sandbox'];
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} space-y-1.5`}>
          <div className="flex items-center justify-between text-xs px-1">
            <span className={`font-semibold ${tc.textPrimary}`}>Active Org: {orgs[activeNav % 3]}</span>
            <span className={`text-[10px] font-mono ${tc.accentText}`}>PRO</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {orgs.map((o, i) => (
              <button
                key={o}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`px-2 py-1 text-[10px] font-medium rounded border truncate cursor-pointer ${
                  activeNav % 3 === i ? `${tc.accentBg} text-white border-transparent` : tc.surfaceSubtle
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 12: Notification Bell Menu
    case 12:
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} space-y-1.5`}>
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold flex items-center gap-1.5 ${tc.textPrimary}`}>
              <Bell className={`w-3.5 h-3.5 ${tc.accentText}`} />
              Notifications ({pageIdx})
            </span>
            <button
              type="button"
              onClick={() => setPageIdx(0)}
              className={`text-[10px] underline ${tc.accentText} cursor-pointer`}
            >
              Mark all read
            </button>
          </div>
          <div className={`px-2.5 py-1.5 rounded border ${tc.surfaceSubtle} text-[11px] flex items-center justify-between`}>
            <span className={tc.textSecondary}>Batch #{component.batchNumber} build passed</span>
            <span className="text-[10px] font-mono text-emerald-400">2m ago</span>
          </div>
        </div>
      );

    // 13: Anchor Table of Contents
    case 13: {
      const headings = ['1. Architecture', '2. Theme Tokens', '3. A11y Specs'];
      return (
        <div className={`w-full p-3 ${tc.buttonRadius} ${wrapperMod} space-y-1.5`}>
          <span className={`text-[10px] font-mono uppercase tracking-wider ${tc.textMuted}`}>
            On This Page • {headerPill}
          </span>
          <div className="flex items-center gap-1.5">
            {headings.map((h, i) => (
              <button
                key={h}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`flex-1 py-1 px-2 text-[11px] rounded border-l-2 text-left truncate transition cursor-pointer ${
                  activeNav === i ? `${tc.accentBorder} ${tc.accentSoft} font-semibold` : `border-transparent ${tc.textSecondary}`
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 14: Filter Pill Sub-Navbar
    case 14: {
      const filters = ['All (2,000)', 'Inputs', 'Buttons', 'Navs'];
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-1`}>
          {filters.map((f, i) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveNav(i)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-full transition cursor-pointer ${
                activeNav === i ? `${tc.accentBg} text-white` : `${tc.surfaceSubtle} ${tc.textSecondary}`
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      );
    }

    // 15: Split Dual-Tier Header
    case 15:
      return (
        <div className={`w-full ${tc.buttonRadius} ${wrapperMod} overflow-hidden`}>
          <div className={`flex items-center justify-between px-3 py-1.5 border-b ${tc.surfaceSubtle} text-xs`}>
            <span className={`font-bold ${tc.textPrimary}`}>NvAULT Cloud • {headerPill}</span>
            <span className="text-[10px] font-mono text-emerald-400">● All Systems Operational</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 text-[11px]">
            {['Deployments', 'Analytics', 'Edge Logs'].map((tab, i) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  activeNav === i ? `${tc.accentSoft} font-semibold` : tc.textSecondary
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      );

    // 16: Collapsible Tree Sidebar
    case 16:
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} space-y-1 text-xs`}>
          <button
            type="button"
            onClick={() => setTreeOpen(!treeOpen)}
            className={`w-full flex items-center justify-between px-2 py-1 rounded ${tc.surfaceSubtle} cursor-pointer`}
          >
            <span className={`flex items-center gap-1.5 font-mono text-[11px] ${tc.textPrimary}`}>
              <Folder className={`w-3.5 h-3.5 ${tc.accentText}`} />
              src/archetypes ({headerPill})
            </span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${treeOpen ? '' : '-rotate-90'}`} />
          </button>
          {treeOpen && (
            <div className="pl-4 grid grid-cols-2 gap-1 pt-0.5">
              {['Inputs.tsx', 'Buttons.tsx'].map((file, i) => (
                <button
                  key={file}
                  type="button"
                  onClick={() => setActiveNav(i)}
                  className={`px-2 py-1 text-[11px] font-mono rounded text-left truncate cursor-pointer ${
                    activeNav === i ? `${tc.accentBg} text-white` : tc.textSecondary
                  }`}
                >
                  📄 {file}
                </button>
              ))}
            </div>
          )}
        </div>
      );

    // 17: Quick Jump Floating Pill
    case 17:
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between`}>
          <span className={`text-xs font-medium ${tc.textPrimary}`}>Quick Jump • {component.codeId}</span>
          <div className="inline-flex items-center gap-1 p-1 rounded-full border border-indigo-500/30 bg-indigo-500/10">
            {['Top', 'Props', 'Code'].map((sec, i) => (
              <button
                key={sec}
                type="button"
                onClick={() => setActiveNav(i)}
                className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full cursor-pointer ${
                  activeNav === i ? `${tc.accentBg} text-white` : tc.textSecondary
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>
      );

    // 18: Keyboard Tab Switcher
    case 18: {
      const kTabs = [
        { key: '1', label: 'Preview' },
        { key: '2', label: 'TSX' },
        { key: '3', label: 'Tokens' }
      ];
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} grid grid-cols-3 gap-1.5`}>
          {kTabs.map((t, i) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveNav(i)}
              className={`flex items-center justify-between px-2.5 py-1.5 text-xs ${tc.buttonRadius} border transition cursor-pointer ${
                activeNav === i ? `${tc.accentBg} text-white border-transparent` : `${tc.surfaceSubtle} ${tc.textSecondary}`
              }`}
            >
              <span>{t.label}</span>
              <kbd className="px-1 text-[10px] font-mono rounded bg-black/20">⌥{t.key}</kbd>
            </button>
          ))}
        </div>
      );
    }

    // 19: Mobile Drawer Menu
    case 19:
    default:
      return (
        <div className={`w-full p-2.5 ${tc.buttonRadius} ${wrapperMod} space-y-2`}>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${tc.textPrimary}`}>Mobile Drawer • {headerPill}</span>
            <button
              type="button"
              onClick={() => setDrawerOpen(!drawerOpen)}
              className={`p-1.5 rounded border ${tc.surfaceSubtle} cursor-pointer`}
            >
              {drawerOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>
          </div>
          {drawerOpen && (
            <div className="grid grid-cols-3 gap-1">
              {['Catalog', 'Batches', 'Export'].map((item, i) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveNav(i)}
                  className={`py-1 px-2 text-[11px] font-medium rounded cursor-pointer ${
                    activeNav === i ? `${tc.accentBg} text-white` : `${tc.surfaceSubtle} ${tc.textSecondary}`
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      );
  }
};

/* ============================================================================
 * EXPORTED GROUP A RENDERER
 * ========================================================================== */
export const GroupARenderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  if (component.category === 'inputs') {
    return <InputsArchetypeRenderer component={component} settings={settings} />;
  }
  if (component.category === 'buttons') {
    return <ButtonsArchetypeRenderer component={component} settings={settings} />;
  }
  return <NavigationArchetypeRenderer component={component} settings={settings} />;
};

/* ============================================================================
 * EXPORTED CODE GENERATOR FOR ALL 64 ARCHETYPES IN GROUP A
 * ========================================================================== */
export function generateGroupACode(
  component: VaultComponent,
  settings: PlaygroundSettings,
  format: 'tsx' | 'jsx'
): string {
  // Batch 001 has dedicated handcrafted generators
  if (component.batchNumber === 1) {
    return generateBatch001Code(component, settings, format);
  }
  // Media Gallery Dialog & Picker raw source exports
  if (component.category === 'inputs' && component.archetypeIndex === 2) {
    return component.variantIndex % 2 === 0 ? rawMediaGalleryDialog : rawMediaPickerField;
  }

  const tc = resolveThemeClasses(component, settings);
  const isLight = settings.theme === 'light';
  const { wrapperMod, headerPill, v } = getVariantDecor(component, tc, isLight);
  const isTS = format === 'tsx';
  const compName = `Nvault${component.codeId.replace(/[^A-Za-z0-9]/g, '')}${component.archetype.replace(/[^A-Za-z0-9]/g, '')}`;
  const propsType = isTS ? `{ className = '' }: { className?: string }` : `{ className = '' }`;

  const headerComment = `/**
 * NvAULT Component ${component.codeId}: ${component.name}
 * Category: ${component.categoryName} | Archetype #${component.archetypeIndex + 1}: ${component.archetype}
 * Variant: ${component.variant.label} (${headerPill})
 * Theme: ${settings.theme} | Accent: ${settings.accent} | Radius: ${settings.radius}
 */`;

  // Category-specific authentic interactive templates
  if (component.category === 'inputs') {
    return `${headerComment}
import React, { useState } from 'react';

export function ${compName}(${propsType}) {
  const [value, setValue] = useState${isTS ? '<string>' : ''}('${component.archetype} (${headerPill})');
  const [numericVal, setNumericVal] = useState${isTS ? '<number>' : ''}(${25 + v * 5});
  const [enabled, setEnabled] = useState${isTS ? '<boolean>' : ''}(${v % 2 === 0});
  const [items, setItems] = useState${isTS ? '<string[]>' : ''}(['React 19', 'Tailwind v4', '${headerPill}']);

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto max-w-md ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass}">
        <div className="p-3.5 ${tc.buttonRadius} ${wrapperMod} space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold ${tc.textPrimary}">
              ${component.archetype}
            </span>
            <span className="px-2 py-0.5 text-[10px] font-mono rounded border ${tc.accentSoft}">
              ${component.codeId} • ${headerPill}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter ${component.archetype.toLowerCase()}..."
              className="flex-1 px-3 py-2 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none focus:ring-2 ${tc.accentRing}"
            />
            <button
              type="button"
              onClick={() => setEnabled(!enabled)}
              className="px-3 py-2 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} cursor-pointer"
            >
              {enabled ? 'Verified ✓' : 'Apply'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1">
              {items.map((tag, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  className="px-2 py-0.5 text-[10px] font-mono rounded border ${tc.accentSoft} cursor-pointer"
                >
                  {tag} ×
                </button>
              ))}
            </div>
            <span className="text-[10px] font-mono ${tc.textMuted}">
              Level: {numericVal}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={numericVal}
            onChange={(e) => setNumericVal(Number(e.target.value))}
            className="w-full h-1.5 accent-indigo-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
`;
  }

  if (component.category === 'buttons') {
    return `${headerComment}
import React, { useState } from 'react';

export function ${compName}(${propsType}) {
  const [count, setCount] = useState${isTS ? '<number>' : ''}(${10 + v * 3});
  const [status, setStatus] = useState${isTS ? "<'idle' | 'loading' | 'done'>" : ''}('idle');

  const handleTrigger = () => {
    setStatus('loading');
    setCount((c) => c + 1);
    setTimeout(() => setStatus('done'), 600);
    setTimeout(() => setStatus('idle'), 1800);
  };

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto max-w-md ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass}">
        <div className="p-3.5 ${tc.buttonRadius} ${wrapperMod} flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold block ${tc.textPrimary}">
              ${component.archetype}
            </span>
            <span className="text-[10px] font-mono ${tc.textMuted}">
              ${component.codeId} • ${headerPill} • {count} triggers
            </span>
          </div>

          <button
            type="button"
            disabled={status === 'loading'}
            onClick={handleTrigger}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} shadow transition-transform active:scale-95 cursor-pointer"
          >
            <span>
              {status === 'idle'
                ? '${component.archetype}'
                : status === 'loading'
                ? 'Running...'
                : 'Completed ✓'}
            </span>
            <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-black/20">
              {count}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
`;
  }

  // Navigation category
  return `${headerComment}
import React, { useState } from 'react';

export function ${compName}(${propsType}) {
  const [activeIndex, setActiveIndex] = useState${isTS ? '<number>' : ''}(${v % 4});
  const items = ['Overview', 'Primitives', '${headerPill}', 'Settings'];

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <nav
        aria-label="${component.archetype}"
        className="mx-auto max-w-lg ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass}"
      >
        <div className="p-3 ${tc.buttonRadius} ${wrapperMod} flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full ${tc.accentBg}" />
            <span className="text-xs font-bold ${tc.textPrimary}">
              ${component.archetype}
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border ${tc.accentSoft}">
              ${component.codeId}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {items.map((item, idx) => (
              <button
                key={item}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={\`px-2.5 py-1.5 text-xs font-medium ${tc.buttonRadius} transition cursor-pointer \${
                  activeIndex === idx
                    ? '${tc.accentBg} text-white shadow-sm'
                    : '${tc.textSecondary} hover:bg-zinc-500/10'
                }\`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
`;
}
