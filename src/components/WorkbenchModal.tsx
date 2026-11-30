import React, { useState } from 'react';
import {
  X, Sun, Moon, Contrast, Smartphone, Tablet, Monitor, Copy, Check,
  Terminal, Sparkles, CheckCircle2, Sliders, Download
} from 'lucide-react';
import {
  AccentColor, DensityMode, PlaygroundSettings, RadiusPreset,
  ThemeMode, VaultComponent, ViewportMode
} from '../data/registry';
import { LiveComponentRenderer } from './LiveComponentRenderer';
import { generateComponentCode } from '../utils/themeEngine';
import { recordCodeCopy, recordComponentDownload } from '../utils/telemetry';

interface WorkbenchModalProps {
  component: VaultComponent | null;
  initialSettings: PlaygroundSettings;
  onClose: () => void;
}

const ACCENTS: AccentColor[] = ['indigo', 'emerald', 'rose', 'amber', 'violet', 'cyan'];
const RADII: RadiusPreset[] = ['none', 'md', 'xl', 'full'];
const DENSITIES: DensityMode[] = ['compact', 'default', 'spacious'];

export const WorkbenchModal: React.FC<WorkbenchModalProps> = ({
  component,
  initialSettings,
  onClose
}) => {
  if (!component) return null;

  const [settings, setSettings] = useState<PlaygroundSettings>(initialSettings);
  const [codeFormat, setCodeFormat] = useState<'tsx' | 'jsx'>('tsx');
  const [copied, setCopied] = useState(false);

  const code = generateComponentCode(component, settings, codeFormat);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    recordCodeCopy(component.codeId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    recordComponentDownload(component.codeId, component.name, code, codeFormat);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {component.codeId}
            </span>
            <div>
              <h2 className="text-base font-bold text-white">{component.name}</h2>
              <p className="text-xs text-zinc-400">
                {component.categoryName} • {component.variant.badge} Preset
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Setting Studio Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b border-zinc-800 bg-zinc-900/30 text-xs">
          {/* Theme */}
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 font-medium">Mode:</span>
            <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
              {(['light', 'dark', 'contrast'] as ThemeMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSettings({ ...settings, theme: m })}
                  className={`px-2.5 py-1 rounded-md capitalize font-medium flex items-center gap-1 cursor-pointer ${
                    settings.theme === m ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {m === 'light' && <Sun className="w-3 h-3" />}
                  {m === 'dark' && <Moon className="w-3 h-3" />}
                  {m === 'contrast' && <Contrast className="w-3 h-3" />}
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Viewport */}
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 font-medium">Viewport:</span>
            <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
              {([
                { id: 'mobile', label: 'Mobile (375px)', icon: Smartphone },
                { id: 'tablet', label: 'Tablet (768px)', icon: Tablet },
                { id: 'desktop', label: 'Desktop (100%)', icon: Monitor }
              ] as const).map((v) => {
                const Icon = v.icon;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSettings({ ...settings, viewport: v.id as ViewportMode })}
                    className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1 cursor-pointer ${
                      settings.viewport === v.id
                        ? 'bg-indigo-600 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accent */}
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 font-medium">Accent:</span>
            <div className="flex items-center gap-1.5">
              {ACCENTS.map((acc) => (
                <button
                  key={acc}
                  type="button"
                  onClick={() => setSettings({ ...settings, accent: acc })}
                  title={acc}
                  className={`w-4 h-4 rounded-full capitalize cursor-pointer transition-transform ${
                    acc === 'indigo'
                      ? 'bg-indigo-500'
                      : acc === 'emerald'
                      ? 'bg-emerald-500'
                      : acc === 'rose'
                      ? 'bg-rose-500'
                      : acc === 'amber'
                      ? 'bg-amber-500'
                      : acc === 'violet'
                      ? 'bg-violet-500'
                      : 'bg-cyan-500'
                  } ${settings.accent === acc ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'}`}
                />
              ))}
            </div>
          </div>

          {/* Radius & Density */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-zinc-400">Radius:</span>
              <select
                value={settings.radius}
                onChange={(e) => setSettings({ ...settings, radius: e.target.value as RadiusPreset })}
                className="bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200"
              >
                {RADII.map((r) => (
                  <option key={r} value={r}>
                    {r.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-zinc-400">Density:</span>
              <select
                value={settings.density}
                onChange={(e) => setSettings({ ...settings, density: e.target.value as DensityMode })}
                className="bg-zinc-900 border border-zinc-800 rounded-md px-2 py-1 text-zinc-200"
              >
                {DENSITIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Split Stage & Code Output */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Live Stage */}
          <div className="lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800">
            <div className="flex-1 flex items-center justify-center p-4 min-h-[280px]">
              <LiveComponentRenderer component={component} settings={settings} />
            </div>

            <div className="p-4 border-t border-zinc-800/80 bg-zinc-900/30 space-y-2">
              <div className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Responsive & Accessibility Guarantees
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-zinc-400">
                {component.responsiveFeatures.map((feat) => (
                  <li key={feat} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-indigo-400" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Code Export */}
          <div className="lg:col-span-6 flex flex-col bg-zinc-950">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCodeFormat('tsx')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${
                    codeFormat === 'tsx' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  React TSX
                </button>
                <button
                  type="button"
                  onClick={() => setCodeFormat('jsx')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-semibold cursor-pointer ${
                    codeFormat === 'jsx' ? 'bg-amber-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  React JSX
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-3 py-1 rounded-md text-xs font-semibold bg-emerald-600/20 border border-emerald-500/30 hover:bg-emerald-600/30 text-emerald-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .{codeFormat}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1 rounded-md text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied to Clipboard' : 'Copy Code'}</span>
                </button>
              </div>
            </div>

            <pre className="p-4 text-xs font-mono text-zinc-300 overflow-auto max-h-[340px] leading-relaxed">
              {code}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
