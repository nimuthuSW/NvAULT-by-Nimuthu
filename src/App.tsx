import React, { useMemo, useState, useEffect } from 'react';
import {
  Search, Sun, Moon, Contrast, Smartphone, Tablet, Monitor, Sparkles,
  Layers, Command, Sliders, ChevronLeft, ChevronRight, Terminal, Check,
  Copy, Boxes, ShieldCheck, Zap, LayoutGrid, Code2, RotateCcw
} from 'lucide-react';
import {
  AccentColor, ALL_COMPONENTS, CATEGORIES, CategoryId, DensityMode,
  PlaygroundSettings, RadiusPreset, ThemeMode, VARIANT_MODIFIERS,
  VaultComponent, ViewportMode
} from './data/registry';
import { ComponentCard } from './components/ComponentCard';
import { WorkbenchModal } from './components/WorkbenchModal';
import { StatsRibbon } from './components/StatsRibbon';
import { sanitizeSearchQuery } from './utils/securityGuard';

const ACCENT_OPTIONS: { id: AccentColor; label: string; dot: string }[] = [
  { id: 'indigo', label: 'Indigo', dot: 'bg-indigo-500' },
  { id: 'emerald', label: 'Emerald', dot: 'bg-emerald-500' },
  { id: 'rose', label: 'Rose', dot: 'bg-rose-500' },
  { id: 'amber', label: 'Amber', dot: 'bg-amber-500' },
  { id: 'violet', label: 'Violet', dot: 'bg-violet-500' },
  { id: 'cyan', label: 'Cyan', dot: 'bg-cyan-500' }
];

const ITEMS_PER_PAGE = 24;

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedVariant, setSelectedVariant] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const [globalSettings, setGlobalSettings] = useState<PlaygroundSettings>({
    theme: 'dark',
    viewport: 'desktop',
    accent: 'indigo',
    radius: 'xl',
    density: 'default'
  });

  const [inspected, setInspected] = useState<{
    component: VaultComponent;
    settings: PlaygroundSettings;
  } | null>(null);

  // Keyboard shortcut Cmd+K / Ctrl+K for search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('nvault-search-input')?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const filteredComponents = useMemo(() => {
    const q = sanitizeSearchQuery(searchQuery).toLowerCase();
    return ALL_COMPONENTS.filter((comp) => {
      if (selectedCategory !== 'all' && comp.category !== selectedCategory) return false;
      if (selectedVariant !== 'all' && comp.variant.id !== selectedVariant) return false;
      if (!q) return true;
      return (
        comp.name.toLowerCase().includes(q) ||
        comp.codeId.toLowerCase().includes(q) ||
        comp.categoryName.toLowerCase().includes(q) ||
        comp.variant.badge.toLowerCase().includes(q) ||
        comp.tags.some((t) => t.includes(q))
      );
    });
  }, [selectedCategory, selectedVariant, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredComponents.length / ITEMS_PER_PAGE));
  const currentSlice = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredComponents.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredComponents, page]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [selectedCategory, selectedVariant, searchQuery]);

  const resetGlobalSettings = () => {
    setGlobalSettings({
      theme: 'dark',
      viewport: 'desktop',
      accent: 'indigo',
      radius: 'xl',
      density: 'default'
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 font-black text-white text-sm tracking-tighter">
              Nv
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  Nv<span className="text-indigo-400">AULT</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  1,500 FREE
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 hidden sm:block">
                Multi-Setting React 19 & Tailwind v4 Component Registry
              </p>
            </div>
          </div>

          {/* Instant Search Bar */}
          <div className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="nvault-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 1,500 components (e.g. NV-0042, OTP, Bento, Kanban, Glass)..."
              className="w-full pl-10 pr-14 py-2 text-xs rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-zinc-400 hover:text-white cursor-pointer"
              >
                Clear
              </button>
            ) : (
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-zinc-800 border border-zinc-700 rounded absolute right-2.5 top-1/2 -translate-y-1/2">
                ⌘K
              </kbd>
            )}
          </div>

          {/* Quick Stats Pill */}
          <div className="hidden xl:flex items-center gap-4 text-xs text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>12 Categories</span>
            </div>
            <span>•</span>
            <span>150 Base Archetypes × 10 Variants</span>
            <span>•</span>
            <span className="text-zinc-200 font-medium">MIT Licensed</span>
          </div>
        </div>

        {/* Global Multi-Setting Control Bar */}
        <div className="border-t border-zinc-800/70 bg-zinc-900/60">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              {/* Global Theme Toggle (Dark / Light / High Contrast) */}
              <div className="flex items-center gap-2">
                <span className="text-zinc-400 font-medium">Theme Mode:</span>
                <div className="inline-flex items-center bg-zinc-950 border border-zinc-800 rounded-lg p-0.5">
                  {([
                    { id: 'light', label: 'Light', icon: Sun },
                    { id: 'dark', label: 'Dark', icon: Moon },
                    { id: 'contrast', label: 'Contrast', icon: Contrast }
                  ] as const).map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() =>
                          setGlobalSettings({ ...globalSettings, theme: t.id as ThemeMode })
                        }
                        className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1.5 transition cursor-pointer ${
                          globalSettings.theme === t.id
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Global Responsive Viewport Toggle (Mobile / Tablet / Desktop) */}
              <div className="flex items-center gap-2">
                <span className="text-zinc-400 font-medium">Responsive Viewport:</span>
                <div className="inline-flex items-center bg-zinc-950 border border-zinc-800 rounded-lg p-0.5">
                  {([
                    { id: 'mobile', label: 'Mobile', sub: '375px', icon: Smartphone },
                    { id: 'tablet', label: 'Tablet', sub: '768px', icon: Tablet },
                    { id: 'desktop', label: 'Desktop', sub: '100%', icon: Monitor }
                  ] as const).map((vp) => {
                    const Icon = vp.icon;
                    return (
                      <button
                        key={vp.id}
                        type="button"
                        onClick={() =>
                          setGlobalSettings({ ...globalSettings, viewport: vp.id as ViewportMode })
                        }
                        className={`px-2.5 py-1 rounded-md font-medium flex items-center gap-1.5 transition cursor-pointer ${
                          globalSettings.viewport === vp.id
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{vp.label}</span>
                        <span className="hidden md:inline text-[10px] opacity-75 font-mono">
                          ({vp.sub})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accent Color Swatches */}
              <div className="flex items-center gap-2">
                <span className="text-zinc-400 font-medium">Accent:</span>
                <div className="flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1">
                  {ACCENT_OPTIONS.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() =>
                        setGlobalSettings({ ...globalSettings, accent: acc.id })
                      }
                      title={`Accent: ${acc.label}`}
                      className={`w-4 h-4 rounded-full ${acc.dot} transition-transform cursor-pointer ${
                        globalSettings.accent === acc.id
                          ? 'ring-2 ring-white scale-110'
                          : 'opacity-50 hover:opacity-90'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Radius Preset */}
              <div className="hidden lg:flex items-center gap-1.5">
                <span className="text-zinc-400 font-medium">Radius:</span>
                <div className="inline-flex bg-zinc-950 border border-zinc-800 rounded-lg p-0.5">
                  {(['none', 'md', 'xl', 'full'] as RadiusPreset[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setGlobalSettings({ ...globalSettings, radius: r })}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono uppercase cursor-pointer ${
                        globalSettings.radius === r
                          ? 'bg-zinc-800 text-white font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Density Preset */}
              <div className="hidden xl:flex items-center gap-1.5">
                <span className="text-zinc-400 font-medium">Density:</span>
                <div className="inline-flex bg-zinc-950 border border-zinc-800 rounded-lg p-0.5">
                  {(['compact', 'default', 'spacious'] as DensityMode[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setGlobalSettings({ ...globalSettings, density: d })}
                      className={`px-2 py-0.5 rounded text-[11px] capitalize cursor-pointer ${
                        globalSettings.density === d
                          ? 'bg-zinc-800 text-white font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={resetGlobalSettings}
              className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset Settings
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout: Sidebar + Component Vault Grid */}
      <div className="max-w-[1600px] w-full mx-auto flex-1 flex flex-col lg:flex-row gap-6 px-4 sm:px-6 py-6">
        {/* Category & Design Variant Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 space-y-6">
          {/* Categories List */}
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-3 space-y-1">
            <div className="px-2.5 py-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              <span>Categories</span>
              <span className="font-mono text-indigo-400">1,500</span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/70'
              }`}
            >
              <span>All Components</span>
              <span className="font-mono text-[11px] opacity-80">1,500</span>
            </button>

            <div className="space-y-0.5 max-h-[420px] overflow-y-auto pr-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="font-mono text-[11px] opacity-75">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 10 Design System Variant Filter */}
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-3 space-y-2">
            <div className="px-2 py-1 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              <span>Style Presets (10)</span>
              {selectedVariant !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedVariant('all')}
                  className="text-[10px] text-indigo-400 hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedVariant('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer ${
                  selectedVariant === 'all'
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                All Styles
              </button>
              {VARIANT_MODIFIERS.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedVariant(mod.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer ${
                    selectedVariant === mod.id
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {mod.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Component Feed */}
        <main className="flex-1 min-w-0 space-y-6">
          <StatsRibbon />
          {/* Hero / Category Banner */}
          <div className="rounded-2xl border border-zinc-800/90 bg-gradient-to-r from-zinc-900/90 via-zinc-900/60 to-indigo-950/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {selectedCategory === 'all'
                    ? 'Complete NvAULT Registry'
                    : CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                {filteredComponents.length.toLocaleString()} Interactive React Components
              </h1>
              <p className="text-xs text-zinc-400 max-w-2xl">
                Every component below runs live with independent or global{' '}
                <strong className="text-zinc-200">Dark / Light / Contrast</strong> themes,{' '}
                <strong className="text-zinc-200">Mobile (375px) / Tablet / Desktop</strong> responsive viewports, and one-click TSX/JSX export.
              </p>
            </div>

            {/* Pagination Top Indicator */}
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-2 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-40 hover:bg-zinc-800 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200">
                Page {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-2 rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-40 hover:bg-zinc-800 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Responsive Component Grid */}
          {currentSlice.length === 0 ? (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-12 text-center space-y-3">
              <p className="text-sm font-semibold text-zinc-200">
                No components match "{searchQuery}"
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedVariant('all');
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
              {currentSlice.map((comp) => (
                <ComponentCard
                  key={comp.id}
                  component={comp}
                  globalSettings={globalSettings}
                  onInspect={(c, eff) => setInspected({ component: c, settings: eff })}
                />
              ))}
            </div>
          )}

          {/* Bottom Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-800/80 text-xs">
              <span className="text-zinc-400">
                Showing{' '}
                <strong className="text-zinc-200">
                  {(page - 1) * ITEMS_PER_PAGE + 1}–
                  {Math.min(page * ITEMS_PER_PAGE, filteredComponents.length)}
                </strong>{' '}
                of <strong className="text-zinc-200">{filteredComponents.length}</strong> components
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 disabled:opacity-40 hover:bg-zinc-800 cursor-pointer"
                >
                  Previous
                </button>
                <span className="px-3 py-1.5 font-mono text-zinc-400">
                  {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 disabled:opacity-40 hover:bg-zinc-800 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Full Workbench Modal */}
      <WorkbenchModal
        component={inspected?.component ?? null}
        initialSettings={inspected?.settings ?? globalSettings}
        onClose={() => setInspected(null)}
      />
    </div>
  );
}
export default App;
