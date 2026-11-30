import { AccentColor, DensityMode, PlaygroundSettings, RadiusPreset, VaultComponent } from '../data/registry';
import { generateGroupACode } from '../archetypes/GroupA_InputsButtonsNav';
import { generateGroupBCode } from '../archetypes/GroupB_CardsDataCharts';
import { generateGroupCCode } from '../archetypes/GroupC_OverlaysMarketingAuth';
import { generateGroupDCode } from '../archetypes/GroupD_EcommerceAiFeedback';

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
  const accent = ACCENT_MAP[settings.accent] ?? ACCENT_MAP.indigo;
  const rad = RADIUS_MAP[settings.radius] ?? RADIUS_MAP.xl;
  const den = DENSITY_MAP[settings.density] ?? DENSITY_MAP.default;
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
  switch (comp.category) {
    case 'inputs':
    case 'buttons':
    case 'navigation':
      return generateGroupACode(comp, settings, format);

    case 'cards':
    case 'data-display':
    case 'charts':
      return generateGroupBCode(comp, settings, format);

    case 'overlays':
    case 'marketing':
    case 'auth':
      return generateGroupCCode(comp, settings, format);

    case 'ecommerce':
    case 'ai-chat':
    case 'feedback-states':
    default:
      return generateGroupDCode(comp, settings, format);
  }
}
