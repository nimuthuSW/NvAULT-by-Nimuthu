import React, { useMemo, useState, useEffect } from 'react';
import {
  Search, Sun, Moon, Smartphone, Tablet, Monitor,
  ChevronLeft, ChevronRight, SlidersHorizontal
} from 'lucide-react';
import {
  AccentColor, ALL_BATCHES, ALL_COMPONENTS, CATEGORIES, CategoryId,
  PlaygroundSettings, ThemeMode, VARIANT_MODIFIERS,
  VaultComponent, ViewportMode
} from './data/registry';
import { ComponentCard } from './components/ComponentCard';
import { WorkbenchModal } from './components/WorkbenchModal';
import { NvLogo } from './components/NvLogo';
import { AuraxMediaLibraryShowcase } from './components/AuraxMediaLibraryShowcase';
import { sanitizeSearchQuery } from './utils/securityGuard';

const ACCENT_OPTIONS: { id: AccentColor; dot: string }[] = [
  { id: 'indigo', dot: 'bg-indigo-500' },
  { id: 'emerald', dot: 'bg-emerald-500' },
  { id: 'rose', dot: 'bg-rose-500' },
  { id: 'amber', dot: 'bg-amber-500' },
  { id: 'violet', dot: 'bg-violet-500' },
  { id: 'cyan', dot: 'bg-cyan-500' }
];

const ITEMS_PER_PAGE = 20;

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedBatch, setSelectedBatch] = useState<number | 'all'>(1);
  const [selectedVariant, setSelectedVariant] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [showAuraxMedia, setShowAuraxMedia] = useState(false);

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
      if (selectedBatch !== 'all' && comp.batchNumber !== selectedBatch) return false;
      if (selectedCategory !== 'all' && comp.category !== selectedCategory) return false;
      if (selectedVariant !== 'all' && comp.variant.id !== selectedVariant) return false;
      if (!q) return true;
      return (
        comp.name.toLowerCase().includes(q) ||
        comp.codeId.toLowerCase().includes(q) ||
        comp.categoryName.toLowerCase().includes(q) ||
        comp.variant.badge.toLowerCase().includes(q)
      );
    });
  }, [selectedBatch, selectedCategory, selectedVariant, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredComponents.length / ITEMS_PER_PAGE));
  const currentSlice = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredComponents.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredComponents, page]);

  useEffect(() => {
    setPage(1);
  }, [selectedCategory, selectedVariant, searchQuery]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Clean Single Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <NvLogo size={30} showWordmark={true} />
            <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-500">
              2,000 components (100 batches × 20)
            </span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-sm relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="nvault-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search components (⌘K)..."
              className="w-full pl-8 pr-8 py-1.5 text-xs rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-zinc-400 hover:text-white cursor-pointer"
              >
                ×
              </button>
            )}
          </div>

          {/* Compact Multi-Settings: Dark/Light + Viewport + Accent */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Dark / Light Switch */}
            <div className="inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setGlobalSettings({ ...globalSettings, theme: 'light' })}
                title="Light Mode"
                className={`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${
                  globalSettings.theme === 'light'
                    ? 'bg-zinc-100 text-zinc-900 font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Light</span>
              </button>
              <button
                type="button"
                onClick={() => setGlobalSettings({ ...globalSettings, theme: 'dark' })}
                title="Dark Mode"
                className={`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${
                  globalSettings.theme === 'dark'
                    ? 'bg-zinc-800 text-white font-medium'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Dark</span>
              </button>
            </div>

            {/* Responsive Viewport Switch */}
            <div className="inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs">
              {([
                { id: 'mobile', label: 'Mobile', icon: Smartphone },
                { id: 'tablet', label: 'Tablet', icon: Tablet },
                { id: 'desktop', label: 'Desktop', icon: Monitor }
              ] as const).map((vp) => {
                const Icon = vp.icon;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    onClick={() =>
                      setGlobalSettings({ ...globalSettings, viewport: vp.id as ViewportMode })
                    }
                    title={`${vp.label} Viewport`}
                    className={`px-2 py-1 rounded-md flex items-center gap-1 transition cursor-pointer ${
                      globalSettings.viewport === vp.id
                        ? 'bg-indigo-600 text-white font-medium'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden lg:inline">{vp.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Accent Color Dots */}
            <div className="hidden sm:flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5">
              {ACCENT_OPTIONS.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => setGlobalSettings({ ...globalSettings, accent: acc.id })}
                  title={`Accent: ${acc.id}`}
                  className={`w-3.5 h-3.5 rounded-full ${acc.dot} transition-transform cursor-pointer ${
                    globalSettings.accent === acc.id
                      ? 'ring-2 ring-white scale-110'
                      : 'opacity-45 hover:opacity-90'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Clean Horizontal Category Pill Bar */}
        <div className="border-t border-zinc-900 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4 overflow-x-auto">
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowAuraxMedia((v) => !v)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  showAuraxMedia
                    ? 'bg-[#1b74ff] text-white shadow-sm'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20'
                }`}
              >
                <span>★ Aurax Media Library</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedBatch('all');
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                  selectedCategory === 'all' && selectedBatch === 'all'
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                }`}
              >
                All (2,000)
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedBatch('all');
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* 100-Batch Selector + Style Preset Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <select
                value={selectedBatch}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedBatch(val === 'all' ? 'all' : Number(val));
                  if (val !== 'all') setSelectedCategory('all');
                }}
                aria-label="Select Batch (1 to 100)"
                className="bg-zinc-900 border border-indigo-500/40 rounded-lg px-2.5 py-1 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All 100 Batches (2,000)</option>
                {ALL_BATCHES.map((b) => (
                  <option key={b.batchNumber} value={b.batchNumber}>
                    {b.handcraftedReady ? '✓ ' : ''}Batch #{String(b.batchNumber).padStart(3, '0')} ({b.codeRange})
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-500" />
              <select
                value={selectedVariant}
                onChange={(e) => setSelectedVariant(e.target.value)}
                aria-label="Filter by style preset"
                className="bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All 10 Styles</option>
                {VARIANT_MODIFIERS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} ({m.badge})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl w-full mx-auto flex-1 px-4 sm:px-6 py-6 space-y-6">
        {/* Featured Aurax Media Library Interactive Suite */}
        {showAuraxMedia && (
          <AuraxMediaLibraryShowcase settings={globalSettings} />
        )}

        {/* Minimal Results Status & Pagination */}
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>
            Showing <strong className="text-zinc-200">{filteredComponents.length.toLocaleString()}</strong> components
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono px-2 text-zinc-300">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Clean 3-Column Component Grid */}
        {currentSlice.length === 0 ? (
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/20 p-12 text-center space-y-3">
            <p className="text-sm text-zinc-300">No components found for "{searchQuery}"</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedVariant('all');
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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

        {/* Simple Bottom Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer"
            >
              Previous
            </button>
            <span className="text-xs font-mono text-zinc-400 px-2">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg text-xs border border-zinc-800 bg-zinc-900 text-zinc-300 disabled:opacity-30 hover:bg-zinc-800 cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </main>

      {/* Full Workbench Modal (for advanced settings like Radius, Density, JSX/TSX) */}
      <WorkbenchModal
        component={inspected?.component ?? null}
        initialSettings={inspected?.settings ?? globalSettings}
        onClose={() => setInspected(null)}
      />
    </div>
  );
}
export default App;
