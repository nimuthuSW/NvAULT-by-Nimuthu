import React, { useState } from 'react';
import {
  Sun, Moon, Contrast, Smartphone, Tablet, Monitor, Code2, Eye,
  Copy, Check, Maximize2, Terminal
} from 'lucide-react';
import { PlaygroundSettings, ThemeMode, VaultComponent, ViewportMode } from '../data/registry';
import { LiveComponentRenderer } from './LiveComponentRenderer';
import { generateComponentCode } from '../utils/themeEngine';

interface ComponentCardProps {
  component: VaultComponent;
  globalSettings: PlaygroundSettings;
  onInspect: (comp: VaultComponent, effectiveSettings: PlaygroundSettings) => void;
}

export const ComponentCard: React.FC<ComponentCardProps> = ({
  component,
  globalSettings,
  onInspect
}) => {
  const [localTheme, setLocalTheme] = useState<ThemeMode | null>(null);
  const [localViewport, setLocalViewport] = useState<ViewportMode | null>(null);
  const [viewMode, setViewMode] = useState<'preview' | 'tsx' | 'jsx'>('preview');
  const [copied, setCopied] = useState<'code' | 'cli' | null>(null);

  const effectiveSettings: PlaygroundSettings = {
    ...globalSettings,
    theme: localTheme ?? globalSettings.theme,
    viewport: localViewport ?? globalSettings.viewport
  };

  const handleCopyCode = () => {
    const code = generateComponentCode(
      component,
      effectiveSettings,
      viewMode === 'jsx' ? 'jsx' : 'tsx'
    );
    navigator.clipboard.writeText(code);
    setCopied('code');
    setTimeout(() => setCopied(null), 1800);
  };

  const handleCopyCli = () => {
    navigator.clipboard.writeText(`npx nvault-ui@latest add ${component.codeId.toLowerCase()}`);
    setCopied('cli');
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div className="group flex flex-col rounded-2xl border border-zinc-800/80 bg-zinc-900/50 hover:border-zinc-700/90 transition-all overflow-hidden shadow-lg shadow-black/20">
      {/* Top Control Header */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-zinc-800/80 bg-zinc-950/60">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 text-[11px] font-mono font-semibold rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 shrink-0">
            {component.codeId}
          </span>
          <h3 className="text-xs font-semibold text-zinc-100 truncate" title={component.name}>
            {component.archetype}
          </h3>
        </div>

        {/* Per-Card Multi-Settings: Theme & Responsive Viewport */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Theme Switcher */}
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setLocalTheme('light')}
              title="Light Mode Preview"
              className={`p-1 rounded-md transition cursor-pointer ${
                effectiveSettings.theme === 'light'
                  ? 'bg-zinc-100 text-zinc-900'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Sun className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setLocalTheme('dark')}
              title="Dark Mode Preview"
              className={`p-1 rounded-md transition cursor-pointer ${
                effectiveSettings.theme === 'dark'
                  ? 'bg-zinc-700 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Moon className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setLocalTheme('contrast')}
              title="High Contrast Mode"
              className={`p-1 rounded-md transition cursor-pointer ${
                effectiveSettings.theme === 'contrast'
                  ? 'bg-amber-500 text-black'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Contrast className="w-3 h-3" />
            </button>
          </div>

          {/* Responsive Viewport Switcher */}
          <div className="hidden sm:flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setLocalViewport('mobile')}
              title="Mobile Viewport (375px)"
              className={`p-1 rounded-md transition cursor-pointer ${
                effectiveSettings.viewport === 'mobile'
                  ? 'bg-indigo-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Smartphone className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setLocalViewport('tablet')}
              title="Tablet Viewport (768px)"
              className={`p-1 rounded-md transition cursor-pointer ${
                effectiveSettings.viewport === 'tablet'
                  ? 'bg-indigo-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Tablet className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setLocalViewport('desktop')}
              title="Desktop Viewport (100%)"
              className={`p-1 rounded-md transition cursor-pointer ${
                effectiveSettings.viewport === 'desktop'
                  ? 'bg-indigo-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Monitor className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Stage Area: Live Preview or Code View */}
      <div className="relative flex-1 flex flex-col justify-center overflow-hidden">
        {viewMode === 'preview' ? (
          <LiveComponentRenderer component={component} settings={effectiveSettings} />
        ) : (
          <div className="bg-zinc-950 p-3.5 h-[190px] overflow-auto text-[11px] font-mono text-zinc-300 leading-relaxed">
            <pre className="whitespace-pre-wrap">
              {generateComponentCode(component, effectiveSettings, viewMode)}
            </pre>
          </div>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-t border-zinc-800/80 bg-zinc-950/80 text-xs">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setViewMode('preview')}
            className={`px-2 py-1 rounded-md text-[11px] font-medium flex items-center gap-1 cursor-pointer ${
              viewMode === 'preview'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Eye className="w-3 h-3" /> Preview
          </button>
          <button
            type="button"
            onClick={() => setViewMode('tsx')}
            className={`px-2 py-1 rounded-md text-[11px] font-mono font-medium flex items-center gap-1 cursor-pointer ${
              viewMode === 'tsx'
                ? 'bg-zinc-800 text-indigo-300'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Code2 className="w-3 h-3" /> TSX
          </button>
          <button
            type="button"
            onClick={() => setViewMode('jsx')}
            className={`px-2 py-1 rounded-md text-[11px] font-mono font-medium cursor-pointer ${
              viewMode === 'jsx'
                ? 'bg-zinc-800 text-amber-300'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            JSX
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleCopyCli}
            title="Copy CLI install command"
            className="px-2 py-1 rounded-md text-[11px] font-mono text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 flex items-center gap-1 cursor-pointer"
          >
            {copied === 'cli' ? <Check className="w-3 h-3 text-emerald-400" /> : <Terminal className="w-3 h-3" />}
            <span className="hidden md:inline">{copied === 'cli' ? 'CLI Copied' : 'CLI'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopyCode}
            title="Copy standalone React code"
            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 flex items-center gap-1 cursor-pointer"
          >
            {copied === 'code' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied === 'code' ? 'Copied!' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={() => onInspect(component, effectiveSettings)}
            title="Open Full Interactive Workbench"
            className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
