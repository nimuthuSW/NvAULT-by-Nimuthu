import { AccentColor, DensityMode, PlaygroundSettings, RadiusPreset, VaultComponent } from '../data/registry';
import { generateBatch001Code } from '../batches/Batch001_Inputs';
import rawMediaGalleryDialog from '../media-library/MediaGalleryDialog.js?raw';
import rawMediaPickerField from '../media-library/MediaPickerField.js?raw';

export interface ThemeClasses {
  stageBg: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  surfaceSubtle: string;
  inputBg: string;
  accentBg: string;
  accentHover: string;
  accentText: string;
  accentSoft: string;
  accentRing: string;
  accentBorder: string;
  radiusClass: string;
  buttonRadius: string;
  padClass: string;
  gapClass: string;
}

const ACCENT_MAP: Record<AccentColor, {
  bg: string;
  hover: string;
  text: string;
  softDark: string;
  softLight: string;
  ring: string;
  border: string;
}> = {
  indigo: {
    bg: 'bg-indigo-600',
    hover: 'hover:bg-indigo-500',
    text: 'text-indigo-500',
    softDark: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    softLight: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    ring: 'focus:ring-indigo-500/30',
    border: 'border-indigo-500'
  },
  emerald: {
    bg: 'bg-emerald-600',
    hover: 'hover:bg-emerald-500',
    text: 'text-emerald-500',
    softDark: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    softLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    ring: 'focus:ring-emerald-500/30',
    border: 'border-emerald-500'
  },
  rose: {
    bg: 'bg-rose-600',
    hover: 'hover:bg-rose-500',
    text: 'text-rose-500',
    softDark: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    softLight: 'bg-rose-50 text-rose-700 border-rose-200',
    ring: 'focus:ring-rose-500/30',
    border: 'border-rose-500'
  },
  amber: {
    bg: 'bg-amber-600',
    hover: 'hover:bg-amber-500',
    text: 'text-amber-500',
    softDark: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    softLight: 'bg-amber-50 text-amber-800 border-amber-200',
    ring: 'focus:ring-amber-500/30',
    border: 'border-amber-500'
  },
  violet: {
    bg: 'bg-violet-600',
    hover: 'hover:bg-violet-500',
    text: 'text-violet-500',
    softDark: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    softLight: 'bg-violet-50 text-violet-700 border-violet-200',
    ring: 'focus:ring-violet-500/30',
    border: 'border-violet-500'
  },
  cyan: {
    bg: 'bg-cyan-600',
    hover: 'hover:bg-cyan-500',
    text: 'text-cyan-500',
    softDark: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    softLight: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    ring: 'focus:ring-cyan-500/30',
    border: 'border-cyan-500'
  }
};

const RADIUS_MAP: Record<RadiusPreset, { card: string; btn: string }> = {
  none: { card: 'rounded-none', btn: 'rounded-none' },
  md: { card: 'rounded-lg', btn: 'rounded-md' },
  xl: { card: 'rounded-2xl', btn: 'rounded-xl' },
  full: { card: 'rounded-3xl', btn: 'rounded-full' }
};

const DENSITY_MAP: Record<DensityMode, { pad: string; gap: string }> = {
  compact: { pad: 'p-3.5', gap: 'gap-2.5' },
  default: { pad: 'p-5', gap: 'gap-4' },
  spacious: { pad: 'p-7', gap: 'gap-6' }
};

export function resolveThemeClasses(
  comp: VaultComponent,
  settings: PlaygroundSettings
): ThemeClasses {
  const isLight = settings.theme === 'light';
  const isContrast = settings.theme === 'contrast';
  const accent = ACCENT_MAP[settings.accent];
  const rad = RADIUS_MAP[settings.radius];
  const den = DENSITY_MAP[settings.density];
  const tone = comp.variant.styleTone;

  let cardBg = isLight ? 'bg-white' : isContrast ? 'bg-black' : 'bg-zinc-900/90';
  let cardBorder = isLight ? 'border border-zinc-200/90' : isContrast ? 'border-2 border-white' : 'border border-zinc-800';

  if (tone === 'glass') {
    cardBg = isLight ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-zinc-900/65 backdrop-blur-md';
    cardBorder = isLight ? 'border border-zinc-200/70' : 'border border-white/10';
  } else if (tone === 'elevated') {
    cardBg = isLight ? 'bg-white shadow-xl shadow-zinc-200/70' : 'bg-zinc-900 shadow-2xl shadow-black/70';
  } else if (tone === 'brutalist') {
    cardBorder = isLight
      ? 'border-2 border-zinc-900 shadow-[4px_4px_0px_0px_#18181b]'
      : 'border-2 border-zinc-100 shadow-[4px_4px_0px_0px_#f4f4f5]';
  } else if (tone === 'neon') {
    cardBorder = `border ${accent.border} shadow-lg`;
  } else if (tone === 'minimal') {
    cardBorder = isLight ? 'border border-transparent' : 'border border-zinc-800/40';
  }

  return {
    stageBg: isLight
      ? 'nv-preview-light bg-zinc-100/90 text-zinc-900'
      : isContrast
      ? 'nv-preview-contrast bg-black text-white'
      : 'nv-preview-dark bg-zinc-950 text-zinc-100',
    cardBg,
    cardBorder,
    textPrimary: isLight ? 'text-zinc-900' : 'text-zinc-100',
    textSecondary: isLight ? 'text-zinc-600' : 'text-zinc-300',
    textMuted: isLight ? 'text-zinc-400' : 'text-zinc-500',
    surfaceSubtle: isLight ? 'bg-zinc-100/80 border-zinc-200/80' : 'bg-zinc-800/60 border-zinc-700/60',
    inputBg: isLight
      ? 'bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400'
      : 'bg-zinc-950/90 border-zinc-800 text-zinc-100 placeholder:text-zinc-500',
    accentBg: accent.bg,
    accentHover: accent.hover,
    accentText: accent.text,
    accentSoft: isLight ? accent.softLight : accent.softDark,
    accentRing: accent.ring,
    accentBorder: accent.border,
    radiusClass: rad.card,
    buttonRadius: rad.btn,
    padClass: den.pad,
    gapClass: den.gap
  };
}

export function generateComponentCode(
  comp: VaultComponent,
  settings: PlaygroundSettings,
  format: 'tsx' | 'jsx'
): string {
  if (comp.batchNumber === 1) {
    return generateBatch001Code(comp, settings, format);
  }
  if (comp.archetype.includes('Media Gallery')) {
    return comp.variantIndex % 2 === 0 ? rawMediaGalleryDialog : rawMediaPickerField;
  }
  const tc = resolveThemeClasses(comp, settings);
  const compFuncName = comp.name.replace(/[^a-zA-Z0-9]/g, '');
  const isTS = format === 'tsx';
  const propsSig = isTS
    ? `({ className = '' }: { className?: string })`
    : `({ className = '' })`;

  return `import React, { useState } from 'react';

/**
 * NvAULT Component: ${comp.codeId} — ${comp.name}
 * Category: ${comp.categoryName} | Variant: ${comp.variant.badge}
 * Pre-configured Settings:
 * - Theme: ${settings.theme}
 * - Responsive: Mobile-first + Container Query ready (@container)
 * - Accent: ${settings.accent} | Radius: ${settings.radius} | Density: ${settings.density}
 */
export function ${compFuncName}${propsSig} {
  const [active, setActive] = useState${isTS ? '<boolean>' : ''}(false);

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-xl ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} transition-all duration-200">
        <div className="flex flex-col @sm:flex-row @sm:items-center justify-between ${tc.gapClass}">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border ${tc.accentSoft} ${tc.buttonRadius}">
              <span>${comp.codeId}</span>
              <span>•</span>
              <span>${comp.variant.badge}</span>
            </div>
            <h3 className="text-base font-semibold tracking-tight ${tc.textPrimary}">
              ${comp.archetype}
            </h3>
            <p className="text-xs ${tc.textSecondary}">
              ${comp.description}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2 @sm:pt-0 shrink-0">
            <button
              type="button"
              onClick={() => setActive(!active)}
              className="px-3.5 py-2 text-xs font-medium text-white ${tc.accentBg} ${tc.accentHover} ${tc.buttonRadius} transition-transform active:scale-95 cursor-pointer"
            >
              {active ? 'Active State' : 'Trigger Action'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`;
}
