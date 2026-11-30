import React, { useState } from 'react';
import {
  Mail, Lock, Eye, EyeOff, Check, X, ShieldCheck, RefreshCw,
  Smartphone, KeyRound, AlertCircle, Sparkles, ArrowRight, Copy
} from 'lucide-react';
import { PlaygroundSettings, VaultComponent } from '../data/registry';
import { resolveThemeClasses, ThemeClasses } from '../utils/themeEngine';

/**
 * BATCH 001 (NV-0001 to NV-0020)
 * 20 Handcrafted, Distinct Interactive Components:
 * - NV-0001..NV-0010: 10 Distinct Floating Label & Smart Input Architectures
 * - NV-0011..NV-0020: 10 Distinct OTP Verification & 2FA Input Architectures
 */

export const Batch001Renderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const slot = component.batchSlot; // 1..20

  // Shared interactive states for Batch 1 components
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [otp, setOtp] = useState<string[]>(['4', '8', '2', '9', '', '']);
  const [activeOtpIdx, setActiveOtpIdx] = useState(4);
  const [verified, setVerified] = useState(false);

  const handleOtpKey = (index: number, val: string) => {
    const digit = val.replace(/[^0-9A-Za-z]/g, '').slice(-1).toUpperCase();
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 5) setActiveOtpIdx(index + 1);
  };

  switch (slot) {
    // NV-0001: Obsidian Glass Floating Label Email Input
    case 1:
      return (
        <div className="w-full space-y-2">
          <div className="relative">
            <input
              type="email"
              value={text}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(e) => setText(e.target.value)}
              placeholder=" "
              className={`peer w-full px-3.5 pt-5 pb-2 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none focus:ring-2 ${tc.accentRing}`}
            />
            <label
              className={`absolute left-3.5 transition-all pointer-events-none ${
                focused || text
                  ? `top-1.5 text-[10px] font-semibold ${tc.accentText}`
                  : `top-3 text-xs ${tc.textMuted}`
              }`}
            >
              Work Email Address
            </label>
            <Mail className={`w-4 h-4 absolute right-3.5 top-3.5 ${focused ? tc.accentText : tc.textMuted}`} />
          </div>
          <div className="flex justify-between text-[10px]">
            <span className={tc.textMuted}>NV-0001 • Glass Floating Label</span>
            <span className={text.includes('@') ? 'text-emerald-400' : tc.textMuted}>
              {text.includes('@') ? '✓ Valid domain' : 'Enter @company.com'}
            </span>
          </div>
        </div>
      );

    // NV-0002: Minimal Studio Bottom-Border Material Floating Input
    case 2:
      return (
        <div className="w-full space-y-2">
          <div className="relative border-b-2 border-zinc-700 focus-within:border-indigo-500 transition-colors pt-3 pb-1">
            <span className={`block text-[10px] uppercase tracking-wider font-semibold ${tc.accentText}`}>
              Full Legal Name
            </span>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Nimuthu Sipsara"
              className={`w-full bg-transparent text-xs py-1 focus:outline-none ${tc.textPrimary}`}
            />
          </div>
          <p className={`text-[10px] ${tc.textMuted}`}>NV-0002 • Minimal Bottom-Border Studio Input</p>
        </div>
      );

    // NV-0003: Precision 1px Border Outline Cutout Floating Label
    case 3:
      return (
        <div className="w-full space-y-2 pt-1">
          <div className="relative">
            <span
              className={`absolute -top-2 left-3 px-1.5 text-[10px] font-medium ${tc.cardBg} ${tc.accentText} border ${tc.surfaceSubtle} rounded`}
            >
              Project Slug
            </span>
            <div className={`flex items-center border ${tc.inputBg} ${tc.buttonRadius} overflow-hidden`}>
              <span className={`px-2.5 py-2 text-xs font-mono border-r ${tc.surfaceSubtle} ${tc.textMuted}`}>
                nvault.dev/
              </span>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                placeholder="my-design-system"
                className="flex-1 px-2.5 py-2 text-xs font-mono bg-transparent focus:outline-none"
              />
            </div>
          </div>
        </div>
      );

    // NV-0004: Soft Elevated Password Toggle Floating Input
    case 4:
      return (
        <div className="w-full space-y-2">
          <div className="relative">
            <Lock className={`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 ${tc.textMuted}`} />
            <input
              type={reveal ? 'text' : 'password'}
              value={text || 'NvAULT#2026!'}
              onChange={(e) => setText(e.target.value)}
              className={`w-full pl-9 pr-9 py-2.5 text-xs border shadow-inner ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
            />
            <button
              type="button"
              onClick={() => setReveal(!reveal)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${tc.textMuted} hover:${tc.textPrimary} cursor-pointer`}
            >
              {reveal ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4].map((bar) => (
              <div key={bar} className={`h-1 flex-1 rounded-full ${bar <= 3 ? tc.accentBg : 'bg-zinc-700'}`} />
            ))}
            <span className="text-[10px] font-mono text-emerald-400 ml-1">Strong</span>
          </div>
        </div>
      );

    // NV-0005: Aurora Mesh Gradient Ring Floating Input
    case 5:
      return (
        <div className="w-full space-y-2">
          <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400">
            <div className={`flex items-center justify-between px-3 py-2 rounded-[10px] ${tc.cardBg}`}>
              <div className="flex-1">
                <div className="text-[10px] font-semibold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  AI Prompt Seed
                </div>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Generate glassmorphic dashboard..."
                  className={`w-full text-xs bg-transparent focus:outline-none ${tc.textPrimary}`}
                />
              </div>
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            </div>
          </div>
        </div>
      );

    // NV-0006: Neo-Brutalist High-Contrast Floating Box Input
    case 6:
      return (
        <div className="w-full space-y-1.5">
          <label className={`block text-[11px] font-black uppercase tracking-wider ${tc.textPrimary}`}>
            06 // Brutalist Handle
          </label>
          <div className="flex border-2 border-zinc-100 shadow-[3px_3px_0px_0px_#6366f1]">
            <span className="px-2.5 py-2 bg-indigo-600 text-white font-mono font-bold text-xs">@</span>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="NIMUTHU_DEV"
              className={`w-full px-3 py-2 text-xs font-mono font-bold bg-zinc-950 text-white focus:outline-none`}
            />
          </div>
        </div>
      );

    // NV-0007: Tactile Matte Inset Pill Floating Input
    case 7:
      return (
        <div className="w-full space-y-2">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${tc.surfaceSubtle} shadow-inner`}>
            <span className={`text-[11px] font-semibold shrink-0 ${tc.textSecondary}`}> Tag:</span>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="react-19-tailwind-v4"
              className={`w-full text-xs bg-transparent focus:outline-none ${tc.textPrimary}`}
            />
            {text && (
              <button onClick={() => setText('')} className="text-zinc-400 hover:text-white cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      );

    // NV-0008: Cyber Pulse Live Validation Floating Input
    case 8:
      return (
        <div className="w-full space-y-1.5">
          <div className={`flex items-center justify-between px-3 py-2 border ${tc.accentBorder} ${tc.buttonRadius} bg-zinc-950/90 shadow-md`}>
            <div>
              <div className={`text-[10px] font-mono ${tc.accentText}`}>WEBHOOK_ENDPOINT_URL</div>
              <input
                type="url"
                value={text || 'https://api.nvault.dev/v1/hooks'}
                onChange={(e) => setText(e.target.value)}
                className="w-full text-xs font-mono text-zinc-100 bg-transparent focus:outline-none"
              />
            </div>
            <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              200 OK
            </span>
          </div>
        </div>
      );

    // NV-0009: Dual Split Country + Phone Floating Input
    case 9:
      return (
        <div className="w-full space-y-1.5">
          <label className={`block text-[11px] font-medium ${tc.textSecondary}`}>
            SMS Recovery Number
          </label>
          <div className={`flex items-stretch border ${tc.inputBg} ${tc.buttonRadius} overflow-hidden`}>
            <select
              aria-label="Country code"
              className={`px-2.5 text-xs font-mono border-r ${tc.surfaceSubtle} bg-transparent focus:outline-none`}
            >
              <option>🇱🇰 +94</option>
              <option>🇺🇸 +1</option>
              <option>🇬🇧 +44</option>
            </select>
            <input
              type="tel"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="77 123 4567"
              className="flex-1 px-3 py-2 text-xs font-mono bg-transparent focus:outline-none"
            />
          </div>
        </div>
      );

    // NV-0010: Micro-Interactive Character Counter & Clear Input
    case 10:
      return (
        <div className="w-full space-y-1.5">
          <div className="flex justify-between text-[11px]">
            <span className={`font-medium ${tc.textPrimary}`}>Bio Headline</span>
            <span className="font-mono text-[10px] text-indigo-400">{text.length}/40</span>
          </div>
          <div className="relative flex items-center">
            <input
              type="text"
              maxLength={40}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Staff UI Engineer building NvAULT..."
              className={`w-full pl-3 pr-16 py-2 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
            />
            <button
              type="button"
              onClick={() => setVerified(!verified)}
              className={`absolute right-1.5 px-2.5 py-1 text-[10px] font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {verified ? 'Saved ✓' : 'Save'}
            </button>
          </div>
        </div>
      );

    // =========================================================================
    // NV-0011 to NV-0020: 10 Distinct OTP & 2FA Verification Components
    // =========================================================================

    // NV-0011: Obsidian Glass 6-Digit Split OTP Verifier
    case 11:
      return (
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold ${tc.textPrimary}`}>6-Digit Authenticator</span>
            <span className={`font-mono text-[11px] ${tc.accentText}`}>00:29s</span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {otp.map((digit, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={digit}
                onFocus={() => setActiveOtpIdx(i)}
                onChange={(e) => handleOtpKey(i, e.target.value)}
                aria-label={`OTP digit ${i + 1}`}
                className={`h-9 text-center font-mono text-sm font-bold border ${
                  activeOtpIdx === i ? `${tc.accentBorder} ring-2 ${tc.accentRing}` : tc.inputBg
                } ${tc.buttonRadius} focus:outline-none`}
              />
            ))}
          </div>
        </div>
      );

    // NV-0012: Minimal Studio 3-3 Grouped Dash OTP
    case 12:
      return (
        <div className="w-full space-y-2">
          <div className="text-[11px] text-center font-medium opacity-80">
            Enter 3-3 Security Code sent to your email
          </div>
          <div className="flex items-center justify-center gap-1.5">
            {otp.slice(0, 3).map((d, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={d}
                onChange={(e) => handleOtpKey(i, e.target.value)}
                aria-label={`First group digit ${i + 1}`}
                className={`w-8 h-9 text-center font-mono text-xs font-bold border-b-2 bg-transparent ${tc.textPrimary} border-zinc-600 focus:border-indigo-500 focus:outline-none`}
              />
            ))}
            <span className="px-1 font-mono text-zinc-500">—</span>
            {otp.slice(3, 6).map((d, i) => (
              <input
                key={i + 3}
                type="text"
                maxLength={1}
                value={d}
                onChange={(e) => handleOtpKey(i + 3, e.target.value)}
                aria-label={`Second group digit ${i + 1}`}
                className={`w-8 h-9 text-center font-mono text-xs font-bold border-b-2 bg-transparent ${tc.textPrimary} border-zinc-600 focus:border-indigo-500 focus:outline-none`}
              />
            ))}
          </div>
        </div>
      );

    // NV-0013: Precision 4-Digit Bank PIN Masked OTP
    case 13:
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-semibold">
              <KeyRound className={`w-3.5 h-3.5 ${tc.accentText}`} /> Vault PIN
            </span>
            <button
              type="button"
              onClick={() => setReveal(!reveal)}
              className="text-[11px] text-indigo-400 hover:underline cursor-pointer"
            >
              {reveal ? 'Mask PIN' : 'Show PIN'}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {otp.slice(0, 4).map((d, i) => (
              <div
                key={i}
                onClick={() => handleOtpKey(i, String((Number(d) + 1) % 10))}
                className={`h-10 flex items-center justify-center font-mono text-sm font-bold border ${tc.inputBg} ${tc.buttonRadius} cursor-pointer`}
              >
                {reveal ? d || '0' : '•'}
              </div>
            ))}
          </div>
        </div>
      );

    // NV-0014: Soft Elevated Auto-Verify Toast OTP Card
    case 14:
      return (
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Auto-Verify TOTP</span>
            <span className="px-2 py-0.5 text-[10px] rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <Check className="w-3 h-3" /> Verified
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {['4', '8', '2', '9', '1', '7'].map((d, i) => (
              <div
                key={i}
                className={`h-8 flex items-center justify-center font-mono text-xs font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 ${tc.buttonRadius}`}
              >
                {d}
              </div>
            ))}
          </div>
        </div>
      );

    // NV-0015: Aurora Gradient Hardware Backup Code OTP
    case 15:
      return (
        <div className="w-full space-y-2">
          <div className="text-[11px] font-semibold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Hardware YubiKey / Backup Code
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={text || 'NVLT-9482-X79B'}
              onChange={(e) => setText(e.target.value.toUpperCase())}
              className={`flex-1 px-3 py-2 text-xs font-mono tracking-widest border ${tc.inputBg} ${tc.buttonRadius}`}
            />
            <button
              type="button"
              onClick={() => setVerified(!verified)}
              className={`px-3 py-2 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {verified ? 'OK' : 'Verify'}
            </button>
          </div>
        </div>
      );

    // NV-0016: Neo-Brutalist High-Contrast Arcade OTP
    case 16:
      return (
        <div className="w-full space-y-2">
          <div className="text-[10px] font-mono font-black uppercase">16 // ENTER ACCESS TOKEN</div>
          <div className="grid grid-cols-5 gap-1.5">
            {['N', 'V', '7', '7', 'X'].map((c, i) => (
              <div
                key={i}
                className="h-9 flex items-center justify-center font-mono text-xs font-black bg-zinc-950 text-white border-2 border-white shadow-[2px_2px_0px_0px_#6366f1]"
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      );

    // NV-0017: Tactile Matte SMS Resend Timer OTP
    case 17:
      return (
        <div className="w-full space-y-2">
          <div className="grid grid-cols-6 gap-1.5">
            {otp.map((d, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={d}
                onChange={(e) => handleOtpKey(i, e.target.value)}
                aria-label={`SMS code digit ${i + 1}`}
                className={`h-8 text-center font-mono text-xs border ${tc.surfaceSubtle} ${tc.buttonRadius}`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className={tc.textMuted}>Didn&apos;t receive SMS?</span>
            <button
              type="button"
              onClick={() => setOtp(['5', '1', '9', '0', '3', '8'])}
              className={`font-semibold flex items-center gap-1 ${tc.accentText} cursor-pointer`}
            >
              <RefreshCw className="w-3 h-3" /> Auto-Fill Demo Code
            </button>
          </div>
        </div>
      );

    // NV-0018: Cyber Pulse QR + TOTP Dual Verifier
    case 18:
      return (
        <div className="w-full flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg border border-indigo-500/40 bg-zinc-950 p-1.5 grid grid-cols-3 gap-0.5 shrink-0">
            {[1, 0, 1, 0, 1, 0, 1, 1, 1].map((b, i) => (
              <div key={i} className={b ? 'bg-indigo-400 rounded-[1px]' : 'bg-transparent'} />
            ))}
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="text-[11px] font-semibold">Scan QR or enter 6-digit token</div>
            <input
              type="text"
              maxLength={6}
              value={text || '482910'}
              onChange={(e) => setText(e.target.value)}
              className={`w-full px-2.5 py-1 text-xs font-mono tracking-[0.35em] border ${tc.inputBg} ${tc.buttonRadius}`}
            />
          </div>
        </div>
      );

    // NV-0019: Dual Split Email + OTP Inline Row
    case 19:
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className={tc.textSecondary}>nimuthu@nvault.dev</span>
            <span className="text-emerald-400 font-mono">Code Sent ✓</span>
          </div>
          <div className="flex items-center gap-1.5">
            {otp.slice(0, 4).map((d, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={d}
                onChange={(e) => handleOtpKey(i, e.target.value)}
                aria-label={`Inline code digit ${i + 1}`}
                className={`w-9 h-9 text-center font-mono text-xs font-bold border ${tc.inputBg} ${tc.buttonRadius}`}
              />
            ))}
            <button
              type="button"
              onClick={() => setVerified(!verified)}
              className={`flex-1 h-9 text-xs font-semibold text-white ${tc.accentBg} ${tc.buttonRadius} cursor-pointer`}
            >
              {verified ? 'Unlocked ✓' : 'Unlock'}
            </button>
          </div>
        </div>
      );

    // NV-0020: Micro-Interactive Paste-Ready Clipboard OTP
    case 20:
    default:
      return (
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">One-Click Clipboard OTP</span>
            <button
              type="button"
              onClick={() => {
                setOtp(['9', '2', '4', '7', '3', '1']);
                setVerified(true);
              }}
              className={`px-2 py-0.5 text-[10px] font-mono border ${tc.accentSoft} ${tc.buttonRadius} flex items-center gap-1 cursor-pointer`}
            >
              <Copy className="w-2.5 h-2.5" /> Paste 924731
            </button>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {otp.map((d, i) => (
              <div
                key={i}
                className={`h-8 flex items-center justify-center font-mono text-xs font-bold border ${
                  verified ? 'border-emerald-500/50 text-emerald-300' : tc.inputBg
                } ${tc.buttonRadius}`}
              >
                {d || '–'}
              </div>
            ))}
          </div>
        </div>
      );
  }
};

export function generateBatch001Code(
  comp: VaultComponent,
  settings: PlaygroundSettings,
  format: 'tsx' | 'jsx'
): string {
  const tc: ThemeClasses = resolveThemeClasses(comp, settings);
  const funcName = `Nv${comp.codeId.replace('-', '')}_${comp.archetype.replace(/[^a-zA-Z0-9]/g, '')}`;
  const isTS = format === 'tsx';

  if (comp.batchSlot <= 10) {
    return `import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Sparkles, Check } from 'lucide-react';

/**
 * ${comp.codeId} — ${comp.name} (Batch #001, Slot ${comp.batchSlot}/20)
 * Theme: ${settings.theme} | Viewport: ${settings.viewport} | Accent: ${settings.accent}
 */
export function ${funcName}() {
  const [value, setValue] = useState${isTS ? '<string>' : ''}('');
  const [focused, setFocused] = useState${isTS ? '<boolean>' : ''}(false);

  return (
    <div className="${tc.stageBg} p-4">
      <div className="${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-2">
        <div className="relative">
          <input
            type="text"
            value={value}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => setValue(e.target.value)}
            placeholder=" "
            className="peer w-full px-3.5 pt-5 pb-2 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none focus:ring-2 ${tc.accentRing}"
          />
          <label
            className={\`absolute left-3.5 transition-all pointer-events-none \${
              focused || value
                ? 'top-1.5 text-[10px] font-semibold ${tc.accentText}'
                : 'top-3 text-xs ${tc.textMuted}'
            }\`}
          >
            ${comp.name}
          </label>
        </div>
        <div className="flex justify-between text-[10px] ${tc.textMuted}">
          <span>${comp.codeId} • ${comp.variant.badge}</span>
          <span>{value.length} chars</span>
        </div>
      </div>
    </div>
  );
}
`;
  }

  return `import React, { useState } from 'react';
import { ShieldCheck, RefreshCw, Check } from 'lucide-react';

/**
 * ${comp.codeId} — ${comp.name} (Batch #001, Slot ${comp.batchSlot}/20)
 * Handcrafted 6-Digit OTP Verification Component
 */
export function ${funcName}() {
  const [otp, setOtp] = useState${isTS ? '<string[]>' : ''}(['4', '8', '2', '9', '', '']);
  const [activeIdx, setActiveIdx] = useState${isTS ? '<number>' : ''}(4);

  const handleChange = (index${isTS ? ': number' : ''}, raw${isTS ? ': string' : ''}) => {
    const digit = raw.replace(/[^0-9A-Za-z]/g, '').slice(-1).toUpperCase();
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 5) setActiveIdx(index + 1);
  };

  return (
    <div className="${tc.stageBg} p-4">
      <div className="${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold ${tc.textPrimary}">${comp.name}</span>
          <span className="font-mono text-[11px] ${tc.accentText}">00:30s</span>
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {otp.map((digit, i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              value={digit}
              onFocus={() => setActiveIdx(i)}
              onChange={(e) => handleChange(i, e.target.value)}
              className={\`h-9 text-center font-mono text-sm font-bold border \${
                activeIdx === i ? '${tc.accentBorder} ring-2 ${tc.accentRing}' : '${tc.inputBg}'
              } ${tc.buttonRadius} focus:outline-none\`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
`;
}
