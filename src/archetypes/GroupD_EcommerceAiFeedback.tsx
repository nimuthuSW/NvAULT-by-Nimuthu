import React, { useState } from 'react';
import {
  ShoppingBag, ShoppingCart, Star, Truck, Package, CheckCircle2, Clock, Heart,
  Sparkles, Calendar, Users, Globe, Plus, Minus, Trash2, Tag, ShieldCheck,
  Send, Paperclip, Mic, Bot, Cpu, ExternalLink, Activity, ChevronDown, ChevronUp,
  Volume2, Terminal, Check, X, GitBranch, Layers, Code2, Eye, RefreshCw,
  AlertTriangle, Lock, WifiOff, Wifi, Gauge, Compass, Search, ArrowRight, Copy
} from 'lucide-react';
import { PlaygroundSettings, VaultComponent } from '../data/registry';
import { resolveThemeClasses, ThemeClasses } from '../utils/themeEngine';

/**
 * GROUP D ENGINE — E-COMMERCE (120), AI & CHAT (120), EMPTY & SKELETON STATES (80)
 * Total: 320 unique, interactive components (32 base archetypes × 10 distinct variant architectures).
 */

function getToneDecorations(component: VaultComponent, tc: ThemeClasses, isLight: boolean) {
  const tone = component.variant.styleTone;
  const vIdx = component.variantIndex;

  const badgeTone =
    tone === 'brutalist'
      ? isLight
        ? 'bg-zinc-900 text-white font-mono uppercase tracking-wider border border-zinc-900 shadow-[2px_2px_0px_0px_#18181b]'
        : 'bg-zinc-100 text-zinc-950 font-mono uppercase tracking-wider border border-white shadow-[2px_2px_0px_0px_#ffffff]'
      : tone === 'neon'
      ? `${tc.accentSoft} border ${tc.accentBorder} shadow-[0_0_10px_rgba(99,102,241,0.25)]`
      : tone === 'gradient'
      ? `bg-gradient-to-r from-indigo-500/20 via-purple-500/15 to-cyan-500/20 border ${tc.accentBorder}/40 ${tc.textPrimary}`
      : `border ${tc.accentSoft}`;

  const panelTone =
    tone === 'glass'
      ? isLight
        ? 'bg-white/70 backdrop-blur-md border border-zinc-200/80'
        : 'bg-zinc-900/50 backdrop-blur-md border border-white/10'
      : tone === 'brutalist'
      ? isLight
        ? 'bg-amber-50/70 border-2 border-zinc-900 shadow-[3px_3px_0px_0px_#18181b]'
        : 'bg-zinc-900 border-2 border-zinc-100 shadow-[3px_3px_0px_0px_#f4f4f5]'
      : tone === 'neon'
      ? `bg-zinc-950/80 border ${tc.accentBorder} shadow-[0_0_16px_rgba(99,102,241,0.18)]`
      : tone === 'gradient'
      ? isLight
        ? 'bg-gradient-to-br from-indigo-50/80 via-white to-cyan-50/60 border border-indigo-200/70'
        : 'bg-gradient-to-br from-indigo-950/40 via-zinc-900/90 to-cyan-950/30 border border-indigo-500/30'
      : tone === 'elevated'
      ? isLight
        ? 'bg-white shadow-md border border-zinc-200/70'
        : 'bg-zinc-900 shadow-lg shadow-black/50 border border-zinc-800'
      : tone === 'minimal'
      ? 'bg-transparent border-b border-zinc-500/20 rounded-none'
      : tone === 'soft'
      ? isLight
        ? 'bg-zinc-100/90 border border-transparent'
        : 'bg-zinc-800/50 border border-transparent'
      : `border ${tc.surfaceSubtle}`;

  const ctaTone =
    tone === 'brutalist'
      ? isLight
        ? 'bg-zinc-900 text-white border-2 border-zinc-900 shadow-[2px_2px_0px_0px_#4f46e5] hover:translate-x-[1px] hover:translate-y-[1px]'
        : 'bg-white text-zinc-950 border-2 border-white shadow-[2px_2px_0px_0px_#6366f1] hover:translate-x-[1px] hover:translate-y-[1px]'
      : tone === 'gradient'
      ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white hover:opacity-95 shadow-sm'
      : tone === 'neon'
      ? `${tc.accentBg} text-white shadow-[0_0_12px_rgba(99,102,241,0.45)] ${tc.accentHover}`
      : tone === 'minimal'
      ? `border ${tc.surfaceSubtle} ${tc.textPrimary} hover:bg-zinc-500/10`
      : `${tc.accentBg} ${tc.accentHover} text-white`;

  return { tone, vIdx, badgeTone, panelTone, ctaTone };
}

export const GroupDRenderer: React.FC<{
  component: VaultComponent;
  settings: PlaygroundSettings;
}> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const isLight = settings.theme === 'light';
  const { tone, vIdx, badgeTone, panelTone, ctaTone } = getToneDecorations(component, tc, isLight);
  const archIdx = component.archetypeIndex;

  // Interactive states across archetypes
  const [qty, setQty] = useState(1 + (vIdx % 3));
  const [qty2, setQty2] = useState(1);
  const [selectedColor, setSelectedColor] = useState(vIdx % 4);
  const [selectedSize, setSelectedSize] = useState(vIdx % 4);
  const [liked, setLiked] = useState(vIdx % 2 === 0);
  const [added, setAdded] = useState(false);
  const [promoApplied, setPromoApplied] = useState(vIdx >= 5);
  const [promoText, setPromoText] = useState(vIdx >= 5 ? 'NVAULT20' : '');
  const [activeStep, setActiveStep] = useState(Math.min(3, (vIdx % 3) + 1));
  const [starFilter, setStarFilter] = useState<number | null>(null);
  const [claimed, setClaimed] = useState(false);
  const [wishlist, setWishlist] = useState<boolean[]>([true, true, vIdx % 2 === 0]);
  const [bundleChecks, setBundleChecks] = useState<boolean[]>([true, true, vIdx % 2 === 0]);
  const [guests, setGuests] = useState(2 + (vIdx % 3));
  const [dateTier, setDateTier] = useState(vIdx % 3);
  const [currencyIdx, setCurrencyIdx] = useState(vIdx % 4);
  const [upsellAccepted, setUpsellAccepted] = useState(false);

  // AI & Chat states
  const [prompt, setPrompt] = useState('');
  const [webSearchOn, setWebSearchOn] = useState(vIdx % 2 === 0);
  const [thinkMode, setThinkMode] = useState(vIdx >= 4);
  const [streaming, setStreaming] = useState(false);
  const [copied, setCopied] = useState(false);
  const [modelIdx, setModelIdx] = useState(vIdx % 4);
  const [citationIdx, setCitationIdx] = useState(0);
  const [cotOpen, setCotOpen] = useState(true);
  const [recording, setRecording] = useState(vIdx % 2 === 0);
  const [toolExpanded, setToolExpanded] = useState(vIdx % 2 === 0);
  const [patchStatus, setPatchStatus] = useState<'pending' | 'accepted' | 'rejected'>('pending');
  const [templateCat, setTemplateCat] = useState(0);
  const [compacted, setCompacted] = useState(false);
  const [artifactTab, setArtifactTab] = useState<'preview' | 'code'>('preview');

  // Feedback states
  const [retrying, setRetrying] = useState(false);
  const [loadedPreview, setLoadedPreview] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [accessRequested, setAccessRequested] = useState(false);
  const [setupSteps, setSetupSteps] = useState<boolean[]>([true, vIdx % 2 === 0, false]);

  const HeaderBadge = ({ label, rightText }: { label: string; rightText?: string }) => (
    <div className="flex items-center justify-between gap-2 mb-2">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className={`px-1.5 py-0.5 text-[10px] font-mono ${tc.buttonRadius} ${badgeTone}`}>
          {component.codeId}
        </span>
        <span className={`text-xs font-semibold truncate ${tc.textPrimary}`}>{label}</span>
      </div>
      {rightText && (
        <span className={`text-[10px] font-mono shrink-0 ${tc.textMuted}`}>{rightText}</span>
      )}
    </div>
  );

  // ============================================================================
  // CATEGORY 1: E-COMMERCE UI (archetypeIndex 0..11)
  // ============================================================================
  if (component.category === 'ecommerce') {
    const productNames = [
      'Aether Carbon Keyboard', 'Chronos Titanium Watch', 'Luminar Studio Display',
      'Vortex Spatial Earbuds', 'Kinetix Ergo Mouse', 'Nebula Desk Mat XL',
      'Pulse Mechanical Switch Pack', 'Zenith USB-C Dock', 'Orion Smart Lamp', 'Apex Carbon Stand'
    ];
    const basePrices = [189, 340, 520, 229, 129, 64, 48, 210, 145, 95];
    const prodName = productNames[vIdx % productNames.length];
    const unitPrice = basePrices[vIdx % basePrices.length];

    switch (archIdx) {
      // 0: Slide-Over Shopping Cart
      case 0: {
        const subtotal = qty * unitPrice + qty2 * 58;
        const freeShipGoal = 350;
        const progress = Math.min(100, Math.round((subtotal / freeShipGoal) * 100));
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label={`Cart Drawer • ${component.variant.label}`} rightText={`${qty + qty2} items`} />
            {/* Free shipping meter */}
            <div className={`p-2 ${tc.buttonRadius} ${panelTone} space-y-1`}>
              <div className="flex justify-between text-[10px]">
                <span className={tc.textSecondary}>
                  {subtotal >= freeShipGoal ? '✓ Free Express Shipping unlocked!' : `$${freeShipGoal - subtotal} away from Free Shipping`}
                </span>
                <span className={`font-mono font-semibold ${tc.accentText}`}>{progress}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-500/20 overflow-hidden">
                <div className={`h-full ${tc.accentBg} transition-all duration-300`} style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Cart Items */}
            <div className={`divide-y divide-zinc-500/15 ${tone === 'split' ? 'grid grid-cols-1 @sm:grid-cols-2 gap-2 divide-y-0' : 'space-y-2'}`}>
              <div className={`flex items-center justify-between gap-2 pt-1 ${tone === 'split' ? `p-2 ${panelTone} ${tc.buttonRadius}` : ''}`}>
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`w-8 h-8 shrink-0 flex items-center justify-center ${tc.buttonRadius} ${tc.accentSoft}`}>
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-medium truncate ${tc.textPrimary}`}>{prodName}</p>
                    <p className={`text-[10px] font-mono ${tc.textMuted}`}>${unitPrice}.00 each</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className={`w-6 h-6 flex items-center justify-center border ${tc.surfaceSubtle} ${tc.buttonRadius} text-xs cursor-pointer`}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className={`w-5 text-center font-mono text-xs ${tc.textPrimary}`}>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(qty + 1)}
                    className={`w-6 h-6 flex items-center justify-center border ${tc.surfaceSubtle} ${tc.buttonRadius} text-xs cursor-pointer`}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {qty2 > 0 && (
                <div className={`flex items-center justify-between gap-2 pt-2 ${tone === 'split' ? `p-2 ${panelTone} ${tc.buttonRadius}` : ''}`}>
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`w-8 h-8 shrink-0 flex items-center justify-center ${tc.buttonRadius} border ${tc.surfaceSubtle}`}>
                      <Package className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs font-medium truncate ${tc.textPrimary}`}>Coiled Aviator Cable</p>
                      <p className={`text-[10px] font-mono ${tc.textMuted}`}>$58.00 • Obsidian</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setQty2(0)}
                      title="Remove item"
                      className={`p-1 text-rose-400 hover:bg-rose-500/10 ${tc.buttonRadius} cursor-pointer`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Checkout CTA */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className={`text-[10px] block ${tc.textMuted}`}>Estimated Total</span>
                <span className={`text-sm font-bold font-mono ${tc.textPrimary}`}>${subtotal}.00</span>
              </div>
              <button
                type="button"
                onClick={() => setAdded(!added)}
                className={`px-3.5 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} inline-flex items-center gap-1.5 cursor-pointer`}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>{added ? 'Redirecting...' : 'Express Checkout'}</span>
              </button>
            </div>
          </div>
        );
      }

      // 1: Product Quick-View Card
      case 1: {
        const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'];
        return (
          <div className="w-full space-y-2.5">
            <div className={`flex flex-col @sm:flex-row gap-3 ${tone === 'split' ? 'items-stretch' : 'items-center'}`}>
              {/* Visual Preview Thumbnail */}
              <div className={`relative w-full @sm:w-28 h-24 shrink-0 ${tc.buttonRadius} ${panelTone} flex flex-col items-center justify-center overflow-hidden`}>
                <div className={`w-10 h-10 rounded-full ${colors[selectedColor]} opacity-85 blur-[1px] transition-all duration-300 flex items-center justify-center text-white shadow-md`}>
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="mt-1 text-[9px] font-mono uppercase tracking-wider opacity-75">{component.variant.badge}</span>
                <button
                  type="button"
                  onClick={() => setLiked(!liked)}
                  className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/30 text-white hover:scale-110 transition cursor-pointer"
                >
                  <Heart className={`w-3 h-3 ${liked ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
              </div>

              {/* Info & Controls */}
              <div className="flex-1 min-w-0 space-y-1.5 w-full">
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 ${tc.buttonRadius} ${badgeTone}`}>
                    {component.codeId} • IN STOCK
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" /> 4.{8 + (vIdx % 2)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className={`text-xs font-bold truncate ${tc.textPrimary}`}>{prodName}</h4>
                  <span className={`text-xs font-mono font-bold ${tc.accentText}`}>${unitPrice}</span>
                </div>
                <p className={`text-[11px] line-clamp-1 ${tc.textSecondary}`}>
                  CNC machined housing with hot-swappable tactile module ({component.variant.label}).
                </p>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1.5">
                    {colors.map((c, i) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSelectedColor(i)}
                        className={`w-4 h-4 rounded-full ${c} ${selectedColor === i ? 'ring-2 ring-offset-1 ring-indigo-400 scale-110' : 'opacity-60'} transition cursor-pointer`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setAdded(!added)}
                    className={`px-3 py-1 text-[11px] font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
                  >
                    {added ? '✓ In Bag' : '+ Quick Add'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      }

      // 2: Color & Size Swatch Picker
      case 2: {
        const finishes = [
          { name: 'Obsidian Matte', hex: 'bg-zinc-800', stock: 'In Stock' },
          { name: 'Cobalt Anodized', hex: 'bg-indigo-600', stock: 'Low Stock (3)' },
          { name: 'Emerald Sage', hex: 'bg-emerald-600', stock: 'In Stock' },
          { name: 'Desert Titanium', hex: 'bg-amber-600', stock: 'Pre-Order' }
        ];
        const sizes = ['XS', 'S', 'M', 'L', 'XL'];
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Finish & Size Matrix" rightText={finishes[selectedColor].stock} />
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className={tc.textSecondary}>Finish: <strong className={tc.textPrimary}>{finishes[selectedColor].name}</strong></span>
                <span className={`font-mono text-[10px] ${tc.accentText}`}>SKU-{component.numericId}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {finishes.map((f, i) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setSelectedColor(i)}
                    className={`p-1.5 border ${tc.buttonRadius} flex items-center gap-1.5 text-left transition cursor-pointer ${
                      selectedColor === i ? `${tc.accentBorder} ${tc.accentSoft}` : tc.surfaceSubtle
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${f.hex} border border-white/20`} />
                    <span className="text-[10px] font-medium truncate">{f.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px]">
                <span className={tc.textMuted}>Select Fit / Size</span>
                <span className={`underline cursor-pointer ${tc.accentText}`}>Size Guide (cm)</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {sizes.map((s, i) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(i)}
                    className={`py-1.5 text-xs font-mono font-semibold border ${tc.buttonRadius} transition cursor-pointer ${
                      selectedSize === i ? ctaTone : `${tc.surfaceSubtle} ${tc.textSecondary}`
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      }

      // 3: Order Summary Checkout
      case 3: {
        const rawTotal = unitPrice + 42;
        const discount = promoApplied ? Math.round(rawTotal * 0.2) : 0;
        const tax = 14;
        const finalTotal = rawTotal - discount + tax;
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Checkout Ledger" rightText={promoApplied ? '20% OFF' : 'Standard'} />
            <div className="flex gap-1.5">
              <div className="relative flex-1">
                <Tag className={`w-3.5 h-3.5 absolute left-2.5 top-2 ${tc.textMuted}`} />
                <input
                  type="text"
                  value={promoText}
                  onChange={(e) => setPromoText(e.target.value.toUpperCase())}
                  placeholder="Promo code (NVAULT20)"
                  className={`w-full pl-8 pr-2 py-1.5 text-xs font-mono border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none`}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!promoText) setPromoText('NVAULT20');
                  setPromoApplied(!promoApplied);
                }}
                className={`px-3 py-1.5 text-xs font-semibold border ${tc.buttonRadius} ${
                  promoApplied ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400' : ctaTone
                } cursor-pointer`}
              >
                {promoApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </div>

            <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-1 text-xs`}>
              <div className="flex justify-between">
                <span className={tc.textSecondary}>Subtotal ({1 + (vIdx % 3)} items)</span>
                <span className="font-mono">${rawTotal}.00</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo ({promoText || 'NVAULT20'})</span>
                  <span className="font-mono">-${discount}.00</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className={tc.textSecondary}>Estimated Duties & Tax</span>
                <span className="font-mono">${tax}.00</span>
              </div>
              <div className="border-t border-zinc-500/20 pt-1.5 mt-1 flex justify-between items-baseline font-bold">
                <span className={tc.textPrimary}>Total Due</span>
                <span className={`text-sm font-mono ${tc.accentText}`}>${finalTotal}.00 USD</span>
              </div>
            </div>
          </div>
        );
      }

      // 4: Shipment Tracking Timeline
      case 4: {
        const steps = [
          { title: 'Order Confirmed', loc: 'Tokyo Hub', time: '09:14' },
          { title: 'Customs Cleared', loc: 'Anchorage Intl', time: '14:40' },
          { title: 'Out for Delivery', loc: 'Courier Van #14', time: 'Live' },
          { title: 'Delivered', loc: 'Front Concierge', time: 'ETA 2h' }
        ];
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label={`Waybill #NV-${component.numericId}88`} rightText={steps[activeStep].title} />
            <div className="grid grid-cols-4 gap-1.5">
              {steps.map((st, i) => {
                const done = i <= activeStep;
                const current = i === activeStep;
                return (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className={`p-2 text-left border ${tc.buttonRadius} transition cursor-pointer ${
                      current ? `${tc.accentBorder} ${tc.accentSoft}` : done ? panelTone : `opacity-50 ${tc.surfaceSubtle}`
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`w-2 h-2 rounded-full ${done ? tc.accentBg : 'bg-zinc-500'}`} />
                      <span className="text-[9px] font-mono opacity-75">{st.time}</span>
                    </div>
                    <p className="text-[10px] font-semibold truncate">{st.title}</p>
                    <p className={`text-[9px] truncate ${tc.textMuted}`}>{st.loc}</p>
                  </button>
                );
              })}
            </div>
            <div className={`flex items-center justify-between px-2.5 py-1.5 text-[11px] ${tc.buttonRadius} ${panelTone}`}>
              <span className="inline-flex items-center gap-1.5">
                <Truck className={`w-3.5 h-3.5 ${tc.accentText}`} />
                <span className={tc.textSecondary}>Carrier: DHL Express Priority • Signature Required</span>
              </span>
              <button
                type="button"
                onClick={() => setActiveStep((activeStep + 1) % 4)}
                className={`text-[10px] font-mono font-semibold ${tc.accentText} underline cursor-pointer`}
              >
                Advance Ping →
              </button>
            </div>
          </div>
        );
      }

      // 5: Verified Review Breakdown
      case 5: {
        const bars = [
          { stars: 5, pct: 78 },
          { stars: 4, pct: 14 },
          { stars: 3, pct: 5 },
          { stars: 2, pct: 2 },
          { stars: 1, pct: 1 }
        ];
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Verified Buyer Ratings" rightText="1,428 Reviews" />
            <div className="flex flex-col @sm:flex-row gap-3 items-center">
              <div className={`p-2.5 text-center shrink-0 ${tc.buttonRadius} ${panelTone} w-full @sm:w-28`}>
                <div className={`text-xl font-bold font-mono ${tc.textPrimary}`}>4.88</div>
                <div className="flex justify-center gap-0.5 text-amber-400 my-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3 h-3 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] text-emerald-400 font-medium flex items-center justify-center gap-0.5">
                  <ShieldCheck className="w-3 h-3" /> 98% Recommend
                </span>
              </div>

              <div className="flex-1 w-full space-y-1">
                {bars.map((b) => (
                  <button
                    key={b.stars}
                    type="button"
                    onClick={() => setStarFilter(starFilter === b.stars ? null : b.stars)}
                    className={`w-full flex items-center gap-2 text-[10px] px-1 py-0.5 rounded transition cursor-pointer ${
                      starFilter === b.stars ? tc.accentSoft : 'hover:bg-zinc-500/10'
                    }`}
                  >
                    <span className="font-mono w-7 text-left">{b.stars} ★</span>
                    <div className="flex-1 h-1.5 rounded-full bg-zinc-500/20 overflow-hidden">
                      <div className="h-full bg-amber-400 transition-all" style={{ width: `${b.pct}%` }} />
                    </div>
                    <span className={`font-mono w-7 text-right ${tc.textMuted}`}>{b.pct}%</span>
                  </button>
                ))}
              </div>
            </div>
            {starFilter && (
              <div className="flex items-center justify-between text-[10px] px-2 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                <span>Filtering {starFilter}-star verified purchases ({component.variant.label})</span>
                <button type="button" onClick={() => setStarFilter(null)} className="underline cursor-pointer">Reset</button>
              </div>
            )}
          </div>
        );
      }

      // 6: Flash Promo Countdown Bar
      case 6: {
        const claimedPct = Math.min(99, 64 + vIdx * 3 + (claimed ? 4 : 0));
        return (
          <div className="w-full space-y-2.5">
            <div className={`p-3 ${tc.buttonRadius} ${panelTone} space-y-2.5`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase bg-rose-500 text-white rounded animate-pulse">
                    FLASH DROP #{vIdx + 1}
                  </span>
                  <span className={`text-xs font-bold ${tc.textPrimary}`}>40% OFF Vault Edition</span>
                </div>
                <div className="flex items-center gap-1 font-mono text-xs">
                  {['02', '18', String(49 - vIdx * 3).padStart(2, '0')].map((unit, i) => (
                    <React.Fragment key={i}>
                      <span className={`px-1.5 py-0.5 border ${tc.surfaceSubtle} ${tc.buttonRadius} font-bold ${tc.accentText}`}>
                        {unit}
                      </span>
                      {i < 2 && <span className={tc.textMuted}>:</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className={tc.textSecondary}>Allocation Claimed ({claimedPct}%)</span>
                  <span className="font-mono text-rose-400">{100 - claimedPct} units left</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-500/20 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all" style={{ width: `${claimedPct}%` }} />
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <span className={`text-[10px] font-mono ${tc.textMuted}`}>{component.codeId} • {component.variant.badge}</span>
                <button
                  type="button"
                  onClick={() => setClaimed(!claimed)}
                  className={`px-3 py-1 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
                >
                  {claimed ? '✓ Spot Reserved (15m)' : 'Claim Lightning Deal'}
                </button>
              </div>
            </div>
          </div>
        );
      }

      // 7: Saved Wishlist Grid
      case 7: {
        const items = [
          { name: 'Aero Carbon Stand', price: '$95', tag: 'Low Stock' },
          { name: 'Lumix Keycap Set', price: '$68', tag: 'Price Drop' },
          { name: 'DAC Studio Amp', price: '$240', tag: 'In Stock' }
        ];
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Saved Wishlist Vault" rightText={`${wishlist.filter(Boolean).length}/3 Ready`} />
            <div className="grid grid-cols-3 gap-2">
              {items.map((it, i) => (
                <div key={it.name} className={`p-2 ${tc.buttonRadius} ${panelTone} flex flex-col justify-between space-y-1.5`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-mono px-1 py-0.2 rounded ${tc.accentSoft}`}>{it.tag}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...wishlist];
                        next[i] = !next[i];
                        setWishlist(next);
                      }}
                      className="cursor-pointer"
                    >
                      <Heart className={`w-3.5 h-3.5 ${wishlist[i] ? 'fill-rose-500 text-rose-500' : tc.textMuted}`} />
                    </button>
                  </div>
                  <div>
                    <p className={`text-[11px] font-semibold truncate ${tc.textPrimary}`}>{it.name}</p>
                    <p className={`text-xs font-mono font-bold ${tc.accentText}`}>{it.price}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAdded(!added)}
                    className={`w-full py-1 text-[10px] font-semibold border ${tc.surfaceSubtle} ${tc.buttonRadius} hover:opacity-90 cursor-pointer`}
                  >
                    Move to Bag
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      }

      // 8: Bundle Discount Card
      case 8: {
        const bundleItems = [
          { name: prodName, price: unitPrice },
          { name: 'Acoustic Wrist Rest', price: 45 },
          { name: 'Coiled USB-C Cable', price: 35 }
        ];
        const rawSum = bundleItems.reduce((acc, it, idx) => acc + (bundleChecks[idx] ? it.price : 0), 0);
        const activeCount = bundleChecks.filter(Boolean).length;
        const bundleDiscount = activeCount === 3 ? Math.round(rawSum * 0.18) : activeCount === 2 ? Math.round(rawSum * 0.1) : 0;

        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Frequently Bought Together" rightText={activeCount === 3 ? 'Save 18%' : 'Bundle & Save'} />
            <div className="space-y-1.5">
              {bundleItems.map((item, i) => (
                <label
                  key={item.name}
                  onClick={() => {
                    const next = [...bundleChecks];
                    next[i] = !next[i];
                    setBundleChecks(next);
                  }}
                  className={`flex items-center justify-between p-2 ${tc.buttonRadius} ${
                    bundleChecks[i] ? panelTone : `opacity-50 border ${tc.surfaceSubtle}`
                  } cursor-pointer transition`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-4 h-4 flex items-center justify-center rounded border text-[10px] ${
                        bundleChecks[i] ? `${tc.accentBg} border-transparent text-white` : tc.surfaceSubtle
                      }`}
                    >
                      {bundleChecks[i] && <Check className="w-3 h-3" />}
                    </span>
                    <span className={`text-xs font-medium ${tc.textPrimary}`}>{item.name}</span>
                  </div>
                  <span className="text-xs font-mono">${item.price}</span>
                </label>
              ))}
            </div>
            <div className="flex items-center justify-between pt-1">
              <div>
                <span className={`text-[10px] block ${tc.textMuted}`}>
                  Bundle Price {bundleDiscount > 0 && <span className="text-emerald-400">(-${bundleDiscount} off)</span>}
                </span>
                <span className={`text-sm font-bold font-mono ${tc.textPrimary}`}>${rawSum - bundleDiscount}.00</span>
              </div>
              <button
                type="button"
                onClick={() => setAdded(!added)}
                className={`px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
              >
                {added ? '✓ Bundle Added' : `Add ${activeCount} to Cart`}
              </button>
            </div>
          </div>
        );
      }

      // 9: Tour Booking Date & Guest Box
      case 9: {
        const dates = [
          { day: 'Fri 14', season: 'Off-Peak', rate: 145 },
          { day: 'Sat 15', season: 'Prime', rate: 175 },
          { day: 'Sun 16', season: 'Twilight', rate: 160 }
        ];
        const activeRate = dates[dateTier].rate;
        const total = activeRate * guests;
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Kyoto Alpine Expedition" rightText={`$${activeRate}/guest`} />
            <div className="grid grid-cols-3 gap-1.5">
              {dates.map((d, i) => (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setDateTier(i)}
                  className={`p-1.5 text-left border ${tc.buttonRadius} transition cursor-pointer ${
                    dateTier === i ? `${tc.accentBorder} ${tc.accentSoft}` : panelTone
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <Calendar className="w-3 h-3 opacity-70" />
                    <span className="font-mono font-bold">${d.rate}</span>
                  </div>
                  <p className="text-xs font-semibold mt-0.5">{d.day}</p>
                  <p className={`text-[9px] ${tc.textMuted}`}>{d.season}</p>
                </button>
              ))}
            </div>

            <div className={`flex items-center justify-between p-2 ${tc.buttonRadius} ${panelTone}`}>
              <div className="flex items-center gap-1.5 text-xs">
                <Users className={`w-3.5 h-3.5 ${tc.accentText}`} />
                <span className={tc.textSecondary}>Travelers</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className={`w-6 h-6 flex items-center justify-center border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
                >
                  -
                </button>
                <span className="font-mono text-xs font-bold w-14 text-center">{guests} Guests</span>
                <button
                  type="button"
                  onClick={() => setGuests(Math.min(10, guests + 1))}
                  className={`w-6 h-6 flex items-center justify-center border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-mono">Total: <strong className={tc.accentText}>${total}.00</strong></span>
              <button
                type="button"
                onClick={() => setAdded(!added)}
                className={`px-3.5 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
              >
                {added ? '✓ Instant Booked' : 'Reserve Dates'}
              </button>
            </div>
          </div>
        );
      }

      // 10: Currency Selector Pill
      case 10: {
        const currencies = [
          { code: 'USD', sym: '$', rate: 1.0, region: 'United States', tax: 'Tax Excl.' },
          { code: 'EUR', sym: '€', rate: 0.92, region: 'Eurozone', tax: '20% VAT Incl.' },
          { code: 'GBP', sym: '£', rate: 0.79, region: 'United Kingdom', tax: '20% VAT Incl.' },
          { code: 'JPY', sym: '¥', rate: 154.5, region: 'Japan', tax: '10% Duty Free' }
        ];
        const curr = currencies[currencyIdx];
        const converted = curr.code === 'JPY' ? Math.round(unitPrice * curr.rate).toLocaleString() : (unitPrice * curr.rate).toFixed(2);

        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Multi-Currency Settlement" rightText={curr.tax} />
            <div className="grid grid-cols-4 gap-1.5">
              {currencies.map((c, i) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrencyIdx(i)}
                  className={`py-2 px-2 border ${tc.buttonRadius} flex flex-col items-center justify-center transition cursor-pointer ${
                    currencyIdx === i ? ctaTone : panelTone
                  }`}
                >
                  <span className="text-xs font-mono font-bold">{c.sym} {c.code}</span>
                  <span className="text-[9px] opacity-75 truncate max-w-full">{c.region}</span>
                </button>
              ))}
            </div>

            <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} flex items-center justify-between text-xs`}>
              <div className="flex items-center gap-2">
                <Globe className={`w-4 h-4 ${tc.accentText}`} />
                <div>
                  <p className={`text-[11px] font-semibold ${tc.textPrimary}`}>Live FX Conversion ({curr.code})</p>
                  <p className={`text-[10px] ${tc.textMuted}`}>1 USD = {curr.rate} {curr.code} • Zero FX Fee</p>
                </div>
              </div>
              <div className="text-right font-mono">
                <span className={`text-sm font-bold ${tc.accentText}`}>{curr.sym}{converted}</span>
              </div>
            </div>
          </div>
        );
      }

      // 11: One-Click Upsell Card
      case 11:
      default: {
        return (
          <div className="w-full space-y-2.5">
            <div className={`p-3 ${tc.buttonRadius} ${panelTone} space-y-2`}>
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 text-[10px] font-mono font-semibold ${tc.buttonRadius} ${badgeTone}`}>
                  POST-PURCHASE OFFER • {component.codeId}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400">SAVE 35%</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className={`text-xs font-bold ${tc.textPrimary}`}>Add 3-Year AppleCare+ & Express Replacement</h4>
                  <p className={`text-[11px] ${tc.textSecondary}`}>
                    Zero deductible accidental damage & 24h courier swap ({component.variant.label}).
                  </p>
                </div>
                <div className="text-right shrink-0 font-mono">
                  <span className={`text-xs line-through block ${tc.textMuted}`}>$69.00</span>
                  <span className={`text-sm font-bold ${tc.accentText}`}>$39.00</span>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setUpsellAccepted(!upsellAccepted)}
                  className={`flex-1 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${
                    upsellAccepted ? 'bg-emerald-600 text-white' : ctaTone
                  } cursor-pointer`}
                >
                  {upsellAccepted ? '✓ Added to Order #NV-904' : '1-Click Add to Existing Order ($39)'}
                </button>
              </div>
            </div>
          </div>
        );
      }
    }
  }

  // ============================================================================
  // CATEGORY 2: AI & CHAT INTERFACES (archetypeIndex 0..11)
  // ============================================================================
  if (component.category === 'ai-chat') {
    const models = [
      { name: 'Claude 3.7 Sonnet', speed: '138 tok/s', ctx: '200K', badge: 'Reasoning' },
      { name: 'GPT-4o Omni', speed: '164 tok/s', ctx: '128K', badge: 'Multimodal' },
      { name: 'Gemini 2.5 Pro', speed: '190 tok/s', ctx: '2M', badge: 'Long Context' },
      { name: 'DeepSeek R1 Distill', speed: '215 tok/s', ctx: '64K', badge: 'CoT Math' }
    ];

    switch (archIdx) {
      // 0: Multimodal Prompt Composer
      case 0: {
        return (
          <div className="w-full space-y-2">
            <HeaderBadge label={`Prompt Studio • ${component.variant.label}`} rightText={models[modelIdx].name} />
            <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-2`}>
              {/* Attachment pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono ${tc.buttonRadius} ${tc.accentSoft}`}>
                  <Code2 className="w-3 h-3" /> schema.prisma (4.2 KB)
                </span>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                  <Paperclip className="w-3 h-3" /> wireframe-v2.png
                </span>
              </div>

              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={`Ask ${models[modelIdx].name} to refactor, analyze, or generate UI...`}
                className={`w-full text-xs bg-transparent focus:outline-none resize-none ${tc.textPrimary}`}
              />

              <div className="flex items-center justify-between pt-1 border-t border-zinc-500/15">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWebSearchOn(!webSearchOn)}
                    className={`px-2 py-1 text-[10px] font-medium ${tc.buttonRadius} border transition cursor-pointer ${
                      webSearchOn ? `${tc.accentSoft} ${tc.accentBorder}` : tc.surfaceSubtle
                    }`}
                  >
                    🌐 Web {webSearchOn ? 'ON' : 'OFF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setThinkMode(!thinkMode)}
                    className={`px-2 py-1 text-[10px] font-medium ${tc.buttonRadius} border transition cursor-pointer ${
                      thinkMode ? 'bg-violet-500/15 text-violet-300 border-violet-500/40' : tc.surfaceSubtle
                    }`}
                  >
                    ⚡ DeepThink {thinkMode ? '32k' : 'Off'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setStreaming(!streaming)}
                  className={`px-3 py-1 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} inline-flex items-center gap-1 cursor-pointer`}
                >
                  <Send className="w-3 h-3" />
                  <span>{streaming ? 'Generating...' : 'Run'}</span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      // 1: Streaming Response Bubble
      case 1: {
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className={`w-6 h-6 ${tc.buttonRadius} ${tc.accentBg} text-white flex items-center justify-center`}>
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <span className={`text-xs font-semibold ${tc.textPrimary}`}>{models[modelIdx].name}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${badgeTone}`}>{models[modelIdx].speed}</span>
              </div>
              <button
                type="button"
                onClick={() => setStreaming(!streaming)}
                className={`text-[10px] font-mono ${tc.accentText} underline cursor-pointer`}
              >
                {streaming ? 'Pause Stream' : 'Re-stream'}
              </button>
            </div>

            <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-2 text-xs`}>
              <p className={tc.textSecondary}>
                Optimized your <code className="px-1 py-0.5 rounded bg-zinc-500/20 font-mono text-[11px]">useVirtualGrid</code> hook with O(1) window slicing and container query breakpoints:
              </p>
              <div className="p-2 rounded bg-zinc-950 text-zinc-200 font-mono text-[10px] flex items-center justify-between border border-zinc-800">
                <code>{`const visible = items.slice(startIdx, endIdx); // ${component.codeId}`}</code>
                <button
                  type="button"
                  onClick={() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1200);
                  }}
                  className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
                >
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
              <div className="flex items-center justify-between text-[10px] pt-0.5">
                <span className={tc.textMuted}>TTFT: 180ms • 99.4% confidence</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setLiked(!liked)}
                    className={`px-1.5 py-0.5 rounded border ${liked ? tc.accentSoft : tc.surfaceSubtle} cursor-pointer`}
                  >
                    👍 Helpful
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      }

      // 2: LLM Model Switcher Pill
      case 2: {
        return (
          <div className="w-full space-y-2">
            <HeaderBadge label="Model Router Switcher" rightText={models[modelIdx].ctx + ' Context'} />
            <div className="grid grid-cols-2 gap-1.5">
              {models.map((m, i) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setModelIdx(i)}
                  className={`p-2 text-left border ${tc.buttonRadius} transition cursor-pointer ${
                    modelIdx === i ? `${tc.accentBorder} ${tc.accentSoft}` : panelTone
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold truncate">{m.name}</span>
                    {modelIdx === i && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono opacity-75 mt-1">
                    <span>{m.badge}</span>
                    <span>{m.speed}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      }

      // 3: Source Citation Chip List
      case 3: {
        const sources = [
          { domain: 'react.dev', title: 'Server Actions & Form Transitions v19', score: '0.98', snippet: 'useActionState manages async form state transitions natively without manual loading flags.' },
          { domain: 'developer.mozilla.org', title: 'CSS Container Queries (@container)', score: '0.95', snippet: 'Container size queries allow components to adapt layout based on ancestor width.' },
          { domain: 'arxiv.org', title: 'Speculative Decoding for Low-Latency LLMs', score: '0.91', snippet: 'Draft models verify 4-6 tokens in parallel in a single forward pass.' }
        ];
        const activeSrc = sources[citationIdx];
        return (
          <div className="w-full space-y-2">
            <HeaderBadge label="RAG Grounding Citations" rightText="3 Verified Sources" />
            <div className="flex flex-wrap gap-1.5">
              {sources.map((s, i) => (
                <button
                  key={s.domain}
                  type="button"
                  onClick={() => setCitationIdx(i)}
                  className={`px-2.5 py-1 text-[11px] font-mono border ${tc.buttonRadius} inline-flex items-center gap-1.5 transition cursor-pointer ${
                    citationIdx === i ? ctaTone : panelTone
                  }`}
                >
                  <span className="px-1 rounded bg-black/20 text-[9px]">[{i + 1}]</span>
                  <span>{s.domain}</span>
                </button>
              ))}
            </div>
            <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-1 text-xs`}>
              <div className="flex items-center justify-between">
                <span className={`font-semibold ${tc.textPrimary}`}>{activeSrc.title}</span>
                <span className="text-[10px] font-mono text-emerald-400">Cosine: {activeSrc.score}</span>
              </div>
              <p className={`text-[11px] ${tc.textSecondary}`}>{activeSrc.snippet}</p>
            </div>
          </div>
        );
      }

      // 4: Token & Cost Meter
      case 4: {
        const promptTok = 3420 + vIdx * 410;
        const outTok = 1280 + vIdx * 190;
        const cachedTok = 8500;
        const cost = ((promptTok * 0.003 + outTok * 0.015) / 1000).toFixed(4);
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Realtime Token Telemetry" rightText={`$${cost} / run`} />
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className={`p-2 ${tc.buttonRadius} ${panelTone}`}>
                <span className={`text-[10px] block ${tc.textMuted}`}>Input Tokens</span>
                <span className={`text-xs font-mono font-bold ${tc.textPrimary}`}>{promptTok.toLocaleString()}</span>
              </div>
              <div className={`p-2 ${tc.buttonRadius} ${panelTone}`}>
                <span className={`text-[10px] block ${tc.textMuted}`}>Cache Hit (90% off)</span>
                <span className="text-xs font-mono font-bold text-emerald-400">{cachedTok.toLocaleString()}</span>
              </div>
              <div className={`p-2 ${tc.buttonRadius} ${panelTone}`}>
                <span className={`text-[10px] block ${tc.textMuted}`}>Output Tokens</span>
                <span className={`text-xs font-mono font-bold ${tc.accentText}`}>{outTok.toLocaleString()}</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="w-full h-2 rounded-full bg-zinc-500/20 overflow-hidden flex">
                <div className="bg-indigo-500 h-full" style={{ width: '28%' }} title="Input" />
                <div className="bg-emerald-500 h-full" style={{ width: '54%' }} title="Cached" />
                <div className="bg-amber-400 h-full" style={{ width: '18%' }} title="Completion" />
              </div>
              <div className="flex justify-between text-[10px] font-mono">
                <span className="text-indigo-400">● Prompt 28%</span>
                <span className="text-emerald-400">● Cache 54%</span>
                <span className="text-amber-400">● Output 18%</span>
              </div>
            </div>
          </div>
        );
      }

      // 5: Chain-of-Thought Accordion
      case 5: {
        const traces = [
          '1. Parsed AST for 32 archetypes and verified TypeScript prop contracts.',
          '2. Evaluated Tailwind container queries (@sm, @md) for 375px viewport compliance.',
          '3. Synthesized deterministic state hooks without external network dependencies.'
        ];
        return (
          <div className="w-full space-y-2">
            <button
              type="button"
              onClick={() => setCotOpen(!cotOpen)}
              className={`w-full p-2.5 ${tc.buttonRadius} ${panelTone} flex items-center justify-between text-xs cursor-pointer`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className={`w-3.5 h-3.5 ${tc.accentText} animate-spin`} style={{ animationDuration: '4s' }} />
                <span className={`font-semibold ${tc.textPrimary}`}>
                  Thought for {2.4 + vIdx * 0.3}s • 3 reasoning steps
                </span>
              </div>
              {cotOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {cotOpen && (
              <div className={`p-2.5 border-l-2 ${tc.accentBorder} ${panelTone} ${tc.buttonRadius} space-y-1.5 text-[11px] font-mono`}>
                {traces.map((t, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className={tc.textSecondary}>{t}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }

      // 6: Voice Waveform Visualizer
      case 6: {
        const bars = [35, 65, 90, 45, 80, 100, 60, 40, 85, 95, 50, 70, 88, 55, 75, 42];
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Realtime Duplex Voice AI" rightText={recording ? 'LIVE • 24kHz PCM' : 'Muted'} />
            <div className={`p-3 ${tc.buttonRadius} ${panelTone} flex items-center justify-between gap-3`}>
              <button
                type="button"
                onClick={() => setRecording(!recording)}
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition cursor-pointer ${
                  recording ? 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.5)]' : ctaTone
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>

              <div className="flex-1 flex items-center justify-center gap-1 h-9">
                {bars.map((h, i) => {
                  const activeHeight = recording ? Math.max(20, (h + vIdx * 9) % 100) : 18;
                  return (
                    <div
                      key={i}
                      className={`w-1.5 rounded-full transition-all duration-300 ${
                        recording ? tc.accentBg : 'bg-zinc-500/40'
                      }`}
                      style={{ height: `${activeHeight}%` }}
                    />
                  );
                })}
              </div>

              <div className="text-right font-mono shrink-0">
                <span className={`text-xs font-bold block ${recording ? 'text-rose-400' : tc.textMuted}`}>
                  {recording ? '00:14' : 'PAUSED'}
                </span>
                <span className="text-[9px] opacity-70">VAD Active</span>
              </div>
            </div>
          </div>
        );
      }

      // 7: Agent Tool Call Card
      case 7: {
        return (
          <div className="w-full space-y-2">
            <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-2`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Terminal className={`w-3.5 h-3.5 ${tc.accentText}`} />
                  <span className="text-xs font-mono font-bold">mcp.postgres.execute_query()</span>
                </div>
                <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  200 OK • 38ms
                </span>
              </div>

              <button
                type="button"
                onClick={() => setToolExpanded(!toolExpanded)}
                className={`w-full text-left text-[10px] font-mono px-2 py-1 rounded border ${tc.surfaceSubtle} flex items-center justify-between cursor-pointer`}
              >
                <span>{toolExpanded ? '▼ Hide JSON Payload & Result' : '▶ Inspect Tool Arguments (JSON)'}</span>
                <span className={tc.accentText}>{component.codeId}</span>
              </button>

              {toolExpanded && (
                <div className="p-2 rounded bg-zinc-950 text-emerald-300 font-mono text-[10px] space-y-1 border border-zinc-800">
                  <div className="text-zinc-400">{`// Arguments`}</div>
                  <div>{`{ "sql": "SELECT code_id, style_tone FROM nvault WHERE batch = ${component.batchNumber} LIMIT 5;" }`}</div>
                  <div className="text-zinc-400 pt-1">{`// Output: 5 rows returned (0.038s)`}</div>
                </div>
              )}
            </div>
          </div>
        );
      }

      // 8: Diff Patch Apply Card
      case 8: {
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold flex items-center gap-1.5">
                <GitBranch className={`w-3.5 h-3.5 ${tc.accentText}`} />
                src/components/ThemeEngine.tsx
              </span>
              <span className="text-[10px] font-mono">
                <span className="text-emerald-400">+4</span> / <span className="text-rose-400">-2</span>
              </span>
            </div>

            <div className="rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950 font-mono text-[10px]">
              <div className="px-2.5 py-1 bg-rose-950/60 text-rose-300 border-l-2 border-rose-500">
                - const timeout = 15000; // legacy polling
              </div>
              <div className="px-2.5 py-1 bg-emerald-950/60 text-emerald-300 border-l-2 border-emerald-500">
                + const timeout = {2500 + vIdx * 250}; // adaptive streaming backoff ({component.codeId})
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>
                Status: <strong className="uppercase">{patchStatus}</strong>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPatchStatus('rejected')}
                  className={`px-2.5 py-1 text-[10px] font-semibold border ${tc.surfaceSubtle} ${tc.buttonRadius} text-rose-400 cursor-pointer`}
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => setPatchStatus('accepted')}
                  className={`px-2.5 py-1 text-[10px] font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
                >
                  {patchStatus === 'accepted' ? '✓ Patch Applied' : 'Apply Diff'}
                </button>
              </div>
            </div>
          </div>
        );
      }

      // 9: Prompt Template Gallery
      case 9: {
        const categories = ['Architecture', 'SQL Audit', 'UI Polish'];
        const templates = [
          [
            { title: 'Zero-Downtime Migration', vars: '{{table}}, {{index}}' },
            { title: 'Event-Driven Saga Pattern', vars: '{{service}}, {{queue}}' }
          ],
          [
            { title: 'EXPLAIN ANALYZE Bottleneck', vars: '{{query_plan}}' },
            { title: 'Row-Level Security Audit', vars: '{{tenant_id}}' }
          ],
          [
            { title: 'WCAG AAA Contrast Fixer', vars: '{{palette}}' },
            { title: 'Spring Physics Micro-Motion', vars: '{{duration_ms}}' }
          ]
        ];
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                {categories.map((cat, i) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setTemplateCat(i)}
                    className={`px-2 py-0.5 text-[10px] font-semibold ${tc.buttonRadius} transition cursor-pointer ${
                      templateCat === i ? ctaTone : panelTone
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>{component.codeId}</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {templates[templateCat].map((tpl) => (
                <button
                  key={tpl.title}
                  type="button"
                  onClick={() => setPrompt(`Execute ${tpl.title} with ${tpl.vars}`)}
                  className={`p-2 text-left ${tc.buttonRadius} ${panelTone} hover:border-indigo-500/50 transition cursor-pointer space-y-1`}
                >
                  <p className={`text-xs font-semibold truncate ${tc.textPrimary}`}>{tpl.title}</p>
                  <p className={`text-[10px] font-mono truncate ${tc.accentText}`}>{tpl.vars}</p>
                </button>
              ))}
            </div>
            {prompt && (
              <div className={`px-2 py-1 text-[10px] font-mono rounded ${tc.accentSoft} truncate`}>
                Loaded: {prompt}
              </div>
            )}
          </div>
        );
      }

      // 10: Context Window Usage Bar
      case 10: {
        const usedK = compacted ? 38 : 142 + vIdx * 4;
        const maxK = 200;
        const pct = Math.round((usedK / maxK) * 100);
        return (
          <div className="w-full space-y-2.5">
            <HeaderBadge label="Context Window Memory" rightText={`${usedK}K / ${maxK}K (${pct}%)`} />
            <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-2`}>
              <div className="w-full h-2.5 rounded-full bg-zinc-500/20 overflow-hidden flex">
                <div className="bg-indigo-500 h-full transition-all" style={{ width: '15%' }} title="System Prompt" />
                <div className="bg-violet-500 h-full transition-all" style={{ width: compacted ? '10%' : '35%' }} title="Files & RAG" />
                <div className="bg-cyan-500 h-full transition-all" style={{ width: compacted ? '8%' : '25%' }} title="Chat History" />
              </div>
              <div className="flex flex-wrap justify-between text-[10px] font-mono">
                <span className="text-indigo-400">■ System: 30K</span>
                <span className="text-violet-400">■ Files: {compacted ? '12K' : '70K'}</span>
                <span className="text-cyan-400">■ History: {compacted ? '16K' : `${usedK - 100}K`}</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-zinc-500/15">
                <span className={`text-[10px] ${tc.textSecondary}`}>
                  {compacted ? '✓ Context summarized (-72% tokens)' : 'Approaching auto-compaction threshold'}
                </span>
                <button
                  type="button"
                  onClick={() => setCompacted(!compacted)}
                  className={`px-2.5 py-1 text-[10px] font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
                >
                  {compacted ? 'Restore Full Context' : 'Compact Memory'}
                </button>
              </div>
            </div>
          </div>
        );
      }

      // 11: AI Artifact Split Preview
      case 11:
      default: {
        return (
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Layers className={`w-3.5 h-3.5 ${tc.accentText}`} />
                <span className={`text-xs font-semibold ${tc.textPrimary}`}>Artifact: RevenuePulseWidget.tsx</span>
              </div>
              <div className={`inline-flex p-0.5 border ${tc.surfaceSubtle} ${tc.buttonRadius}`}>
                <button
                  type="button"
                  onClick={() => setArtifactTab('preview')}
                  className={`px-2 py-0.5 text-[10px] font-medium ${tc.buttonRadius} cursor-pointer ${
                    artifactTab === 'preview' ? ctaTone : tc.textMuted
                  }`}
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setArtifactTab('code')}
                  className={`px-2 py-0.5 text-[10px] font-medium ${tc.buttonRadius} cursor-pointer ${
                    artifactTab === 'code' ? ctaTone : tc.textMuted
                  }`}
                >
                  TSX
                </button>
              </div>
            </div>

            {artifactTab === 'preview' ? (
              <div className={`p-3 ${tc.buttonRadius} ${panelTone} flex items-center justify-between`}>
                <div>
                  <span className={`text-[10px] font-mono uppercase ${tc.textMuted}`}>LIVE ARTIFACT RENDER ({component.codeId})</span>
                  <div className={`text-base font-bold font-mono ${tc.textPrimary}`}>$148,920.00</div>
                  <span className="text-[10px] text-emerald-400 font-semibold">▲ +24.8% vs last sprint</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAdded(!added)}
                  className={`px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
                >
                  {added ? 'Exported ✓' : 'Publish Artifact'}
                </button>
              </div>
            ) : (
              <div className="p-2.5 rounded-lg bg-zinc-950 text-indigo-300 font-mono text-[10px] border border-zinc-800 space-y-0.5">
                <div>{`export const RevenuePulse = () => (`}</div>
                <div className="pl-3 text-emerald-300">{`<Card tone="${component.variant.styleTone}" code="${component.codeId}" />`}</div>
                <div>{`);`}</div>
              </div>
            )}
          </div>
        );
      }
    }
  }

  // ============================================================================
  // CATEGORY 3: EMPTY & SKELETON STATES (archetypeIndex 0..7)
  // ============================================================================
  switch (archIdx) {
    // 0: Zero-Data Empty State
    case 0: {
      return (
        <div className="w-full space-y-2.5 text-center py-1">
          <div className={`w-10 h-10 mx-auto ${tc.buttonRadius} ${panelTone} flex items-center justify-center ${tc.accentText}`}>
            <Layers className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center justify-center gap-1.5">
              <span className={`px-1.5 py-0.2 text-[9px] font-mono ${tc.buttonRadius} ${badgeTone}`}>{component.codeId}</span>
              <h4 className={`text-xs font-bold ${tc.textPrimary}`}>
                {added ? '3 Demo Pipelines Seeded ✓' : 'No Deployment Pipelines Found'}
              </h4>
            </div>
            <p className={`text-[11px] max-w-sm mx-auto ${tc.textSecondary}`}>
              {added
                ? 'Workspace populated with production telemetry & webhook triggers.'
                : `Connect your Git repository or seed sample data to preview ${component.variant.label.toLowerCase()} workflows.`}
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setAdded(!added)}
              className={`px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
            >
              {added ? 'Reset Workspace' : '+ Create First Pipeline'}
            </button>
            <button
              type="button"
              onClick={() => setAdded(true)}
              className={`px-2.5 py-1.5 text-xs font-medium border ${tc.surfaceSubtle} ${tc.buttonRadius} cursor-pointer`}
            >
              Import Demo JSON
            </button>
          </div>
        </div>
      );
    }

    // 1: Shimmer Card Skeleton
    case 1: {
      return (
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-mono px-1.5 py-0.5 ${tc.buttonRadius} ${badgeTone}`}>
              {component.codeId} • {loadedPreview ? 'HYDRATED DATA' : 'SHIMMER SKELETON'}
            </span>
            <button
              type="button"
              onClick={() => setLoadedPreview(!loadedPreview)}
              className={`text-[10px] font-mono font-semibold ${tc.accentText} underline cursor-pointer`}
            >
              {loadedPreview ? 'Show Skeleton' : 'Simulate Hydrate →'}
            </button>
          </div>

          {!loadedPreview ? (
            <div className={`p-3 ${tc.buttonRadius} ${panelTone} space-y-2.5 animate-pulse`}>
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 ${tc.buttonRadius} bg-zinc-500/25 shrink-0`} />
                <div className="flex-1 space-y-1.5">
                  <div className="h-2.5 w-2/3 rounded bg-zinc-500/30" />
                  <div className="h-2 w-1/3 rounded bg-zinc-500/20" />
                </div>
                <div className="h-5 w-14 rounded bg-zinc-500/25" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-zinc-500/20" />
                <div className="h-2 w-4/5 rounded bg-zinc-500/20" />
              </div>
            </div>
          ) : (
            <div className={`p-3 ${tc.buttonRadius} ${panelTone} flex items-center justify-between`}>
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 ${tc.buttonRadius} ${tc.accentSoft} flex items-center justify-center font-bold text-xs`}>
                  NV
                </div>
                <div>
                  <p className={`text-xs font-bold ${tc.textPrimary}`}>Edge Cluster #0{vIdx + 1} Hydrated</p>
                  <p className={`text-[10px] ${tc.textSecondary}`}>99.98% uptime • 14ms P95 latency</p>
                </div>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/15 text-emerald-400">
                READY
              </span>
            </div>
          )}
        </div>
      );
    }

    // 2: 404 Diagnostic Recovery
    case 2: {
      return (
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-rose-500/15 text-rose-400 border border-rose-500/30">
              HTTP 404 • ROUTE_NOT_FOUND
            </span>
            <span className={`text-[10px] font-mono ${tc.textMuted}`}>Trace: nv-{component.numericId}-9x</span>
          </div>

          <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-2`}>
            <p className={`text-xs font-semibold ${tc.textPrimary}`}>
              Path <code className="px-1 py-0.5 rounded bg-zinc-500/20 font-mono text-[11px]">/v2/clusters/replica-{vIdx}</code> moved or archived.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['/v2/clusters/active', '/docs/migration-v2', '/status'].map((route) => (
                <button
                  key={route}
                  type="button"
                  onClick={() => setPrompt(route)}
                  className={`px-2 py-1 text-[10px] font-mono border ${tc.surfaceSubtle} ${tc.buttonRadius} hover:border-indigo-500/50 cursor-pointer`}
                >
                  ↪ {route}
                </button>
              ))}
            </div>
          </div>

          {prompt && (
            <div className="text-[10px] font-mono text-emerald-400">
              ✓ Redirecting router to {prompt}...
            </div>
          )}
        </div>
      );
    }

    // 3: Scheduled Maintenance Card
    case 3: {
      return (
        <div className="w-full space-y-2.5">
          <HeaderBadge label="Scheduled Kernel Upgrade" rightText="Window: 02:00–04:00 UTC" />
          <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-2`}>
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-amber-400">
                <Clock className="w-3.5 h-3.5" /> Zero-Downtime Replica Failover
              </span>
              <span className="font-mono text-[10px]">75% Complete</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-zinc-500/20 overflow-hidden">
              <div className="h-full bg-amber-400 w-3/4" />
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className={`text-[10px] ${tc.textMuted}`}>Read traffic remains 100% operational</span>
              <button
                type="button"
                onClick={() => setSubscribed(!subscribed)}
                className={`px-2.5 py-1 text-[10px] font-semibold ${tc.buttonRadius} ${
                  subscribed ? 'bg-emerald-600 text-white' : ctaTone
                } cursor-pointer`}
              >
                {subscribed ? '✓ Subscribed to SMS' : 'Notify When Done'}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 4: RBAC Permission Locked View
    case 4: {
      return (
        <div className="w-full space-y-2.5">
          <div className={`p-3 ${tc.buttonRadius} ${panelTone} space-y-2`}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                <Lock className="w-3 h-3" /> SCOPE REQUIRED: billing:admin
              </span>
              <span className={`text-[10px] font-mono ${tc.textMuted}`}>{component.codeId}</span>
            </div>
            <p className={`text-xs font-semibold ${tc.textPrimary}`}>
              Production Secret Vault & Invoice Mutation Locked
            </p>
            <p className={`text-[11px] ${tc.textSecondary}`}>
              Your current role (<code className="font-mono">developer:read</code>) cannot rotate master keys.
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className={`text-[10px] ${tc.textMuted}`}>Approver: @security-oncall</span>
              <button
                type="button"
                onClick={() => setAccessRequested(!accessRequested)}
                className={`px-3 py-1 text-xs font-semibold ${tc.buttonRadius} ${
                  accessRequested ? 'bg-emerald-600 text-white' : ctaTone
                } cursor-pointer`}
              >
                {accessRequested ? '✓ JIT Approval Sent (Slack)' : 'Request 1h JIT Elevation'}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 5: Offline Reconnect Banner
    case 5: {
      return (
        <div className="w-full space-y-2.5">
          <div className={`p-3 ${tc.buttonRadius} ${panelTone} flex flex-col @sm:flex-row @sm:items-center justify-between gap-2.5`}>
            <div className="flex items-start gap-2.5">
              <div className={`p-2 ${tc.buttonRadius} ${retrying ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                {retrying ? <Wifi className="w-4 h-4 animate-pulse" /> : <WifiOff className="w-4 h-4" />}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className={`text-xs font-bold ${tc.textPrimary}`}>
                    {retrying ? 'WebSocket Handshake Reconnected' : 'Offline Mode • 4 Mutations Queued'}
                  </h4>
                </div>
                <p className={`text-[11px] ${tc.textSecondary}`}>
                  {retrying
                    ? 'Synced IndexedDB outbox with edge region iad-1.'
                    : `Changes saved locally in IndexedDB. Auto-retry in ${8 - (vIdx % 5)}s.`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setRetrying(!retrying)}
              className={`px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} inline-flex items-center gap-1.5 shrink-0 cursor-pointer`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${retrying ? 'animate-spin' : ''}`} />
              <span>{retrying ? 'Synced ✓' : 'Reconnect Now'}</span>
            </button>
          </div>
        </div>
      );
    }

    // 6: Rate Limit Quota Exceeded
    case 6: {
      return (
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
              HTTP 429 • RATE_LIMIT_EXCEEDED
            </span>
            <span className="text-[10px] font-mono text-rose-400">Retry-After: {18 + vIdx}s</span>
          </div>

          <div className={`p-2.5 ${tc.buttonRadius} ${panelTone} space-y-2`}>
            <div className="flex justify-between text-xs">
              <span className={tc.textSecondary}>Tier Quota: <strong className={tc.textPrimary}>10,000 / 10,000 req/min</strong></span>
              <span className="font-mono text-rose-400 font-bold">100%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-zinc-500/20 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 to-rose-500 w-full" />
            </div>
            <div className="flex items-center justify-between pt-0.5">
              <span className={`text-[10px] ${tc.textMuted}`}>Token bucket refills at 250 req/sec</span>
              <button
                type="button"
                onClick={() => setUpsellAccepted(!upsellAccepted)}
                className={`px-2.5 py-1 text-[10px] font-semibold ${tc.buttonRadius} ${ctaTone} cursor-pointer`}
              >
                {upsellAccepted ? '✓ Burst Cap Unlocked (50K/m)' : 'Enable Auto-Burst'}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 7: First-Run Setup Guide
    case 7:
    default: {
      const checklist = [
        { title: 'Configure Edge API Key & Webhook Secret', time: '1m' },
        { title: `Install NvAULT CLI (${component.codeId})`, time: '2m' },
        { title: 'Trigger First Production Smoke Test', time: '30s' }
      ];
      const doneCount = setupSteps.filter(Boolean).length;
      const pct = Math.round((doneCount / checklist.length) * 100);

      return (
        <div className="w-full space-y-2">
          <HeaderBadge label="Quickstart Onboarding Guide" rightText={`${doneCount}/3 (${pct}%)`} />
          <div className="w-full h-1.5 rounded-full bg-zinc-500/20 overflow-hidden">
            <div className={`h-full ${tc.accentBg} transition-all duration-300`} style={{ width: `${pct}%` }} />
          </div>
          <div className="space-y-1.5 pt-0.5">
            {checklist.map((step, i) => (
              <button
                key={step.title}
                type="button"
                onClick={() => {
                  const next = [...setupSteps];
                  next[i] = !next[i];
                  setSetupSteps(next);
                }}
                className={`w-full p-2 text-left ${tc.buttonRadius} ${panelTone} flex items-center justify-between text-xs transition cursor-pointer`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                      setupSteps[i] ? 'bg-emerald-500 text-white' : `border ${tc.surfaceSubtle}`
                    }`}
                  >
                    {setupSteps[i] ? '✓' : i + 1}
                  </span>
                  <span className={`truncate ${setupSteps[i] ? `line-through ${tc.textMuted}` : tc.textPrimary}`}>
                    {step.title}
                  </span>
                </div>
                <span className={`text-[10px] font-mono shrink-0 ${tc.textMuted}`}>{step.time}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }
  }
};

// ==============================================================================
// CODE GENERATOR FOR ALL 320 GROUP D COMPONENTS (E-COMMERCE, AI-CHAT, FEEDBACK)
// ==============================================================================
export function generateGroupDCode(
  component: VaultComponent,
  settings: PlaygroundSettings,
  format: 'tsx' | 'jsx'
): string {
  const tc = resolveThemeClasses(component, settings);
  const isLight = settings.theme === 'light';
  const { badgeTone, panelTone, ctaTone } = getToneDecorations(component, tc, isLight);
  const isTS = format === 'tsx';
  const funcName = `Nv${component.codeId.replace('-', '')}_${component.archetype.replace(/[^a-zA-Z0-9]/g, '')}`;
  const propsSig = isTS ? `({ className = '' }: { className?: string })` : `({ className = '' })`;
  const vIdx = component.variantIndex;
  const archIdx = component.archetypeIndex;

  const headerComment = `/**
 * NvAULT Component: ${component.codeId} — ${component.name}
 * Category: ${component.categoryName} (Batch #${String(component.batchNumber).padStart(3, '0')}, Slot ${component.batchSlot}/20)
 * Style Tone: ${component.variant.label} (${component.variant.badge})
 * Theme: ${settings.theme} | Accent: ${settings.accent} | Radius: ${settings.radius} | Density: ${settings.density}
 */`;

  if (component.category === 'ecommerce') {
    const productNames = [
      'Aether Carbon Keyboard', 'Chronos Titanium Watch', 'Luminar Studio Display',
      'Vortex Spatial Earbuds', 'Kinetix Ergo Mouse', 'Nebula Desk Mat XL',
      'Pulse Mechanical Switch Pack', 'Zenith USB-C Dock', 'Orion Smart Lamp', 'Apex Carbon Stand'
    ];
    const basePrices = [189, 340, 520, 229, 129, 64, 48, 210, 145, 95];
    const prodName = productNames[vIdx % productNames.length];
    const unitPrice = basePrices[vIdx % basePrices.length];

    return `import React, { useState } from 'react';
import { ShoppingBag, ShoppingCart, Star, Heart, Plus, Minus, Check, Tag, Truck } from 'lucide-react';

${headerComment}
export function ${funcName}${propsSig} {
  const [qty, setQty] = useState${isTS ? '<number>' : ''}(${1 + (vIdx % 3)});
  const [selectedIdx, setSelectedIdx] = useState${isTS ? '<number>' : ''}(${vIdx % 4});
  const [active, setActive] = useState${isTS ? '<boolean>' : ''}(false);

  const unitPrice = ${unitPrice};
  const total = qty * unitPrice;

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-lg ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 text-[10px] font-mono ${tc.buttonRadius} ${badgeTone}">
              ${component.codeId}
            </span>
            <h3 className="text-xs font-semibold ${tc.textPrimary}">${component.archetype}</h3>
          </div>
          <span className="text-[10px] font-mono ${tc.textMuted}">${component.variant.badge}</span>
        </div>

        <div className="p-3 ${tc.buttonRadius} ${panelTone} space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold ${tc.textPrimary}">${prodName}</p>
              <p className="text-[11px] ${tc.textSecondary}">Variant #${vIdx + 1} (${component.variant.label}) • Archetype #${archIdx + 1}</p>
            </div>
            <span className="text-sm font-mono font-bold ${tc.accentText}">\${total}.00</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-6 h-6 flex items-center justify-center border ${tc.surfaceSubtle} ${tc.buttonRadius}"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-6 text-center font-mono text-xs">${'{qty}'}</span>
              <button
                type="button"
                onClick={() => setQty(qty + 1)}
                className="w-6 h-6 flex items-center justify-center border ${tc.surfaceSubtle} ${tc.buttonRadius}"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActive(!active)}
              className="px-3.5 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{active ? 'Confirmed ✓' : 'Complete Action'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`;
  }

  if (component.category === 'ai-chat') {
    const models = ['Claude 3.7 Sonnet', 'GPT-4o Omni', 'Gemini 2.5 Pro', 'DeepSeek R1'];
    const activeModel = models[vIdx % models.length];

    return `import React, { useState } from 'react';
import { Bot, Send, Sparkles, Terminal, Check, Copy, Layers } from 'lucide-react';

${headerComment}
export function ${funcName}${propsSig} {
  const [prompt, setPrompt] = useState${isTS ? '<string>' : ''}('');
  const [streaming, setStreaming] = useState${isTS ? '<boolean>' : ''}(false);
  const [copied, setCopied] = useState${isTS ? '<boolean>' : ''}(false);

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-lg ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 text-[10px] font-mono ${tc.buttonRadius} ${badgeTone}">
              ${component.codeId}
            </span>
            <span className="text-xs font-semibold ${tc.textPrimary}">${component.archetype}</span>
          </div>
          <span className="text-[10px] font-mono ${tc.accentText}">${activeModel}</span>
        </div>

        <div className="p-3 ${tc.buttonRadius} ${panelTone} space-y-2 text-xs">
          <p className="${tc.textSecondary}">
            AI Telemetry (${component.variant.label}) • Archetype #${archIdx + 1} ready with streaming state.
          </p>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter prompt or tool parameters..."
              className="flex-1 px-2.5 py-1.5 text-xs border ${tc.inputBg} ${tc.buttonRadius} focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setStreaming(!streaming)}
              className="px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} inline-flex items-center gap-1 cursor-pointer"
            >
              <Send className="w-3 h-3" />
              <span>{streaming ? 'Streaming...' : 'Execute'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`;
  }

  // feedback-states
  return `import React, { useState } from 'react';
import { RefreshCw, Layers, Lock, WifiOff, AlertTriangle, CheckCircle2 } from 'lucide-react';

${headerComment}
export function ${funcName}${propsSig} {
  const [resolved, setResolved] = useState${isTS ? '<boolean>' : ''}(false);

  return (
    <div className={\`@container w-full ${tc.stageBg} p-4 \${className}\`}>
      <div className="mx-auto w-full max-w-lg ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="px-1.5 py-0.5 text-[10px] font-mono ${tc.buttonRadius} ${badgeTone}">
            ${component.codeId} • ${component.variant.badge}
          </span>
          <span className="text-[10px] font-mono ${tc.textMuted}">State #${archIdx + 1}.${vIdx + 1}</span>
        </div>

        <div className="p-3 ${tc.buttonRadius} ${panelTone} flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold ${tc.textPrimary}">
              {resolved ? '${component.archetype} — Recovered ✓' : '${component.archetype}'}
            </h4>
            <p className="text-[11px] ${tc.textSecondary}">
              {resolved
                ? 'Telemetry and state synchronized with primary cluster.'
                : 'Interactive fallback state with ${component.variant.label} styling.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setResolved(!resolved)}
            className="px-3 py-1.5 text-xs font-semibold ${tc.buttonRadius} ${ctaTone} inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <RefreshCw className={\`w-3.5 h-3.5 \${resolved ? 'animate-spin' : ''}\`} />
            <span>{resolved ? 'Reset' : 'Recover'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
`;
}
