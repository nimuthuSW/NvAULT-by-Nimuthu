import React, { useState } from 'react';
import { Sun, Moon, Smartphone, Monitor, Code2, Eye, Copy, Check, Maximize2, Download } from 'lucide-react';
import { PlaygroundSettings, ThemeMode, VaultComponent, ViewportMode } from '../data/registry';
import { LiveComponentRenderer } from './LiveComponentRenderer';
import { generateComponentCode } from '../utils/themeEngine';
import { recordCodeCopy, recordComponentDownload } from '../utils/telemetry';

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
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const effectiveSettings: PlaygroundSettings = {
    ...globalSettings,
    theme: localTheme ?? globalSettings.theme,
    viewport: localViewport ?? globalSettings.viewport
  };

  const isLight = effectiveSettings.theme === 'light';
  const isMobile = effectiveSettings.viewport === 'mobile';

  const handleCopyCode = () => {
    const code = generateComponentCode(component, effectiveSettings, 'tsx');
    navigator.clipboard.writeText(code);
    recordCodeCopy(component.codeId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleDownloadCode = () => {
    const code = generateComponentCode(component, effectiveSettings, 'tsx');
    recordComponentDownload(component.codeId, component.name, code, 'tsx');
  };

  return (
    <div className="group flex flex-col rounded-xl border border-zinc-800/70 bg-zinc-900/40 hover:border-zinc-700 transition-colors overflow-hidden">
      {/* Minimal Header */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-zinc-800/60">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] font-mono text-zinc-500 shrink-0">
            {component.codeId}
          </span>
          <h3 className="text-xs font-medium text-zinc-200 truncate" title={component.name}>
            {component.archetype}
          </h3>
        </div>

        {/* Clean Action Icons */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Quick Light/Dark Toggle */}
          <button
            type="button"
            onClick={() => setLocalTheme(isLight ? 'dark' : 'light')}
            title={isLight ? 'Switch card to Dark' : 'Switch card to Light'}
            className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 transition cursor-pointer"
          >
            {isLight ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* Quick Mobile/Desktop Toggle */}
          <button
            type="button"
            onClick={() => setLocalViewport(isMobile ? 'desktop' : 'mobile')}
            title={isMobile ? 'Switch to Desktop width' : 'Switch to Mobile (375px)'}
            className={`p-1.5 rounded-md transition cursor-pointer ${
              isMobile
                ? 'text-indigo-400 bg-indigo-500/10'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80'
            }`}
          >
            {isMobile ? <Smartphone className="w-3.5 h-3.5" /> : <Monitor className="w-3.5 h-3.5" />}
          </button>

          {/* Preview / Code Toggle */}
          <button
            type="button"
            onClick={() => setShowCode(!showCode)}
            title={showCode ? 'Show Preview' : 'View React Code'}
            className={`p-1.5 rounded-md transition cursor-pointer ${
              showCode
                ? 'text-indigo-400 bg-indigo-500/10'
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80'
            }`}
          >
            {showCode ? <Eye className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
          </button>

          {/* Copy Code */}
          <button
            type="button"
            onClick={handleCopyCode}
            title="Copy TSX Code"
            className="px-2 py-1 rounded-md text-[11px] font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 flex items-center gap-1 transition cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          {/* Download .tsx File */}
          <button
            type="button"
            onClick={handleDownloadCode}
            title="Download standalone .tsx file"
            className="p-1.5 rounded-md text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800/80 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          {/* Expand Modal */}
          <button
            type="button"
            onClick={() => onInspect(component, effectiveSettings)}
            title="Customize in Workbench"
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/80 transition cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Stage Area */}
      <div className="relative flex-1 flex flex-col justify-center overflow-hidden">
        {!showCode ? (
          <LiveComponentRenderer component={component} settings={effectiveSettings} />
        ) : (
          <div className="bg-zinc-950 p-3.5 h-[190px] overflow-auto text-[11px] font-mono text-zinc-300 leading-relaxed">
            <pre className="whitespace-pre-wrap">
              {generateComponentCode(component, effectiveSettings, 'tsx')}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
