export type ThemeMode = 'dark' | 'light' | 'contrast';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';
export type AccentColor = 'indigo' | 'emerald' | 'rose' | 'amber' | 'violet' | 'cyan';
export type RadiusPreset = 'none' | 'md' | 'xl' | 'full';
export type DensityMode = 'compact' | 'default' | 'spacious';

export interface PlaygroundSettings {
  theme: ThemeMode;
  viewport: ViewportMode;
  accent: AccentColor;
  radius: RadiusPreset;
  density: DensityMode;
}

export type CategoryId =
  | 'inputs'
  | 'buttons'
  | 'navigation'
  | 'cards'
  | 'data-display'
  | 'charts'
  | 'overlays'
  | 'marketing'
  | 'auth'
  | 'ecommerce'
  | 'ai-chat'
  | 'feedback-states';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  count: number;
  batchStart: number;
  batchEnd: number;
  description: string;
  iconName: string;
  archetypes: string[];
}

export interface VariantModifier {
  id: string;
  label: string;
  badge: string;
  styleTone: 'glass' | 'minimal' | 'bordered' | 'elevated' | 'gradient' | 'brutalist' | 'soft' | 'neon' | 'split' | 'interactive';
}

export interface BatchMeta {
  batchNumber: number; // 1..100
  codeRange: string;   // e.g. "NV-0001 – NV-0020"
  title: string;
  category: CategoryId;
  categoryName: string;
  handcraftedReady: boolean;
}

export interface VaultComponent {
  id: string;
  codeId: string;
  numericId: number;       // 1..2000
  batchNumber: number;     // 1..100 (20 per batch)
  batchSlot: number;       // 1..20 within the batch
  name: string;
  category: CategoryId;
  categoryName: string;
  archetype: string;
  archetypeIndex: number;
  variant: VariantModifier;
  variantIndex: number;
  description: string;
  tags: string[];
  responsiveFeatures: string[];
  a11yNotes: string;
}

// 200 distinct base archetypes × 10 variants = 2,000 components (100 batches of 20)
export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'inputs',
    name: 'Inputs & Forms',
    count: 240,
    batchStart: 1,
    batchEnd: 12,
    description: 'Accessible inputs, OTP fields, media library pickers, dropzones, and multi-step controls.',
    iconName: 'FormInput',
    archetypes: [
      'Floating Label Input', 'OTP Verification Field', 'Media Gallery Dialog & Picker', 'File Dropzone Upload',
      'Dual Range Slider', 'Multi-Tag Chip Input', 'Currency & Crypto Swap Input', 'Date Range Picker',
      'Color Swatch Picker', 'Credit Card Checkout Input', 'Phone Country Input', 'Password Strength Meter',
      'Inline Editable Field', 'Rich Text Mini-Toolbar', 'Mention Autocomplete Input', 'Schedule Time Slot Picker',
      'Toggle Switch Card', 'Segmented Radio Pill', 'Stepper Quantity Counter', 'API Key Masked Input',
      'Command Search Bar', 'Dimension-Locked Dropzone', 'Multi-File Upload Queue', 'Markdown Live Editor'
    ]
  },
  {
    id: 'buttons',
    name: 'Buttons & Actions',
    count: 200,
    batchStart: 13,
    batchEnd: 22,
    description: 'Micro-interaction buttons, split dropdown triggers, async loaders, and floating action bars.',
    iconName: 'MousePointerClick',
    archetypes: [
      'Primary CTA Button', 'Split Action Dropdown', 'Async Loading Button', 'Copy to Clipboard Pill',
      'Floating Action Trigger', 'Social OAuth Button', 'Keyboard Shortcut Button', 'Magnetic Shine Button',
      'Destructive Hold Button', 'Toggle Bookmark Button', 'Icon Morph Action', 'Multi-Action Button Group',
      'Voice Record Trigger', 'Download Progress Button', 'Theme Switcher Pill', 'Gradient Border Button',
      '3D Tactile Push Button', 'Badge Counter Action', 'Slide-to-Confirm Button', 'Command Launcher Button'
    ]
  },
  {
    id: 'navigation',
    name: 'Navigation & Menus',
    count: 200,
    batchStart: 23,
    batchEnd: 32,
    description: 'Responsive top navbars, collapsible sidebars, mobile bottom docks, and command palettes.',
    iconName: 'Compass',
    archetypes: [
      'Responsive Top Navbar', 'Collapsible App Sidebar', 'Mobile Bottom Tab Bar', 'Breadcrumb Trail',
      'Mega Menu Popover', 'Cursor Pagination Bar', 'Command Palette (⌘K)', 'Multi-Step Wizard Header',
      'Vertical Settings Tabs', 'Floating MacOS Dock', 'Contextual Action Bar', 'Workspace Switcher Menu',
      'Notification Bell Menu', 'Anchor Table of Contents', 'Filter Pill Sub-Navbar', 'Split Dual-Tier Header',
      'Collapsible Tree Sidebar', 'Quick Jump Floating Pill', 'Keyboard Tab Switcher', 'Mobile Drawer Menu'
    ]
  },
  {
    id: 'cards',
    name: 'Cards & Containers',
    count: 200,
    batchStart: 33,
    batchEnd: 42,
    description: 'Bento grid cells, SaaS pricing cards, user profile headers, and interactive media containers.',
    iconName: 'LayoutGrid',
    archetypes: [
      'Bento Feature Cell', 'SaaS Tier Pricing Card', 'Developer Profile Card', 'Article Preview Card',
      'Customer Testimonial Card', 'Remote Job Listing Card', 'Live Event Ticket Card', 'KPI Metric Summary Card',
      'Interactive Audio/Video Card', 'Project Milestone Card', 'Integration App Card', 'Changelog Release Card',
      'Team Member Bio Card', 'Digital Asset Vault Card', 'Collapsible Accordion Card', 'Tour Package Media Card',
      'Hover Reveal Case Card', 'Split Comparison Card', 'Downloadable Resource Card', 'Status Incident Card'
    ]
  },
  {
    id: 'data-display',
    name: 'Data Display & Tables',
    count: 200,
    batchStart: 43,
    batchEnd: 52,
    description: 'Sortable data tables, kanban lanes, VS Code tree explorers, activity timelines, and code diffs.',
    iconName: 'Table2',
    archetypes: [
      'Sortable Enterprise Table', 'Kanban Task Column', 'Git Commit Timeline', 'Key-Value Description List',
      'VS Code File Tree Explorer', 'Feature Comparison Matrix', 'Real-Time Audit Log', 'Syntax Code Block',
      'Interactive JSON Inspector', 'Monthly Schedule Grid', 'Leaderboard Ranking List', 'API Endpoint Reference',
      'Diff Viewer Block', 'Environment Variable Table', 'Webhook Delivery Log', 'Expandable Row Data Grid',
      'Virtual Log Streamer', 'Tag Matrix Directory', 'Permission Role Matrix', 'Database Schema Card'
    ]
  },
  {
    id: 'charts',
    name: 'Charts & Micro-Viz',
    count: 160,
    batchStart: 53,
    batchEnd: 60,
    description: 'SVG sparklines, radial gauges, contribution heatmaps, usage quotas, and funnel metrics.',
    iconName: 'BarChart3',
    archetypes: [
      'Revenue Area Sparkline', 'KPI Delta Stat Card', 'Circular Quota Ring', 'Stacked Bar Breakdown',
      'Latency Gauge Meter', 'Contribution Heatmap Grid', 'Conversion Funnel Bar', 'Storage Usage Bar',
      'Live Ticker Tape', 'Multi-Axis Radar Widget', 'Uptime Status Strip', 'Cohort Retention Matrix',
      'Real-Time RPS Histogram', 'Donut Allocation Card', 'Goal Milestone Progress', 'Cpu & Memory Spark Strip'
    ]
  },
  {
    id: 'overlays',
    name: 'Overlays & Modals',
    count: 160,
    batchStart: 61,
    batchEnd: 68,
    description: 'Confirmation dialogs, slide-over drawers, stacked toasts, context menus, and mobile sheets.',
    iconName: 'Layers',
    archetypes: [
      'Glass Modal Dialog', 'Slide-Over Detail Drawer', 'Stacked Toast Notification', 'Rich Profile Popover',
      'Keyboard Shortcut Tooltip', 'System Announcement Banner', 'Destructive Confirm Modal', 'Right-Click Context Menu',
      'Mobile Pull Bottom Sheet', 'Feature Spotlight Tour', 'Cookie Consent Floating Bar', 'Share Link Dialog',
      'Feedback Emoji Popover', 'Fullscreen Media Gallery Dialog', 'Command Action Sheet', 'Inline Rename Popover'
    ]
  },
  {
    id: 'marketing',
    name: 'Hero & Marketing',
    count: 200,
    batchStart: 69,
    batchEnd: 78,
    description: 'High-converting SaaS heroes, bento grids, social proof clouds, FAQs, and newsletter footers.',
    iconName: 'Sparkles',
    archetypes: [
      'SaaS Split Hero Section', '3-Column Feature Grid', 'Bento Product Showcase', 'Trusted Logo Cloud',
      'Interactive FAQ Accordion', 'Gradient CTA Banner', 'Newsletter Capture Box', 'Multi-Column Mega Footer',
      'Plan Comparison Section', 'Founder Quote Spotlight', 'Stats Counter Banner', 'Video Demo Showcase',
      'Integration Ecosystem Ring', 'Customer Story Carousel', 'Launch Countdown Hero', 'Interactive ROI Calculator',
      'Developer CLI Hero', 'Open-Source GitHub Banner', 'Case Study Metric Strip', 'Sticky Announcement Bar'
    ]
  },
  {
    id: 'auth',
    name: 'Auth & Onboarding',
    count: 120,
    batchStart: 79,
    batchEnd: 84,
    description: 'Passkey logins, split sign-up screens, 2FA TOTP prompts, and workspace onboarding checklists.',
    iconName: 'ShieldCheck',
    archetypes: [
      'Passkey & OAuth Login', 'Split Screen Sign-Up', '2FA Authenticator Prompt', 'Magic Link Sent View',
      'Workspace Organization Picker', 'Onboarding Progress Checklist', 'Role & Permission Selector', 'Invite Team Members Modal',
      'Session Device Manager', 'API Token Generator Card', 'Password Reset Flow', 'SSO Domain Discovery'
    ]
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce UI',
    count: 120,
    batchStart: 85,
    batchEnd: 90,
    description: 'Slide-out shopping carts, variant swatches, order tracking timelines, and verified review cards.',
    iconName: 'ShoppingBag',
    archetypes: [
      'Slide-Over Shopping Cart', 'Product Quick-View Card', 'Color & Size Swatch Picker', 'Order Summary Checkout',
      'Shipment Tracking Timeline', 'Verified Review Breakdown', 'Flash Promo Countdown Bar', 'Saved Wishlist Grid',
      'Bundle Discount Card', 'Tour Booking Date & Guest Box', 'Currency Selector Pill', 'One-Click Upsell Card'
    ]
  },
  {
    id: 'ai-chat',
    name: 'AI & Chat Interfaces',
    count: 120,
    batchStart: 91,
    batchEnd: 96,
    description: 'Multimodal prompt composers, streaming markdown bubbles, model switchers, and reasoning traces.',
    iconName: 'Bot',
    archetypes: [
      'Multimodal Prompt Composer', 'Streaming Response Bubble', 'LLM Model Switcher Pill', 'Source Citation Chip List',
      'Token & Cost Meter', 'Chain-of-Thought Accordion', 'Voice Waveform Visualizer', 'Agent Tool Call Card',
      'Diff Patch Apply Card', 'Prompt Template Gallery', 'Context Window Usage Bar', 'AI Artifact Split Preview'
    ]
  },
  {
    id: 'feedback-states',
    name: 'Empty & Skeleton States',
    count: 80,
    batchStart: 97,
    batchEnd: 100,
    description: 'Zero-data illustrations, shimmer loading skeletons, 404 recovery blocks, and permission locks.',
    iconName: 'Loader',
    archetypes: [
      'Zero-Data Empty State', 'Shimmer Card Skeleton', '404 Diagnostic Recovery', 'Scheduled Maintenance Card',
      'RBAC Permission Locked View', 'Offline Reconnect Banner', 'Rate Limit Quota Exceeded', 'First-Run Setup Guide'
    ]
  }
];

export const VARIANT_MODIFIERS: VariantModifier[] = [
  { id: 'v1', label: 'Obsidian Glass', badge: 'Glassmorphism', styleTone: 'glass' },
  { id: 'v2', label: 'Minimal Studio', badge: 'Ultra Clean', styleTone: 'minimal' },
  { id: 'v3', label: 'Precision Border', badge: '1px Hairline', styleTone: 'bordered' },
  { id: 'v4', label: 'Soft Elevated', badge: 'Layered Shadow', styleTone: 'elevated' },
  { id: 'v5', label: 'Aurora Mesh', badge: 'Gradient Accent', styleTone: 'gradient' },
  { id: 'v6', label: 'Neo-Brutalist', badge: 'High Contrast', styleTone: 'brutalist' },
  { id: 'v7', label: 'Tactile Matte', badge: 'Soft Surface', styleTone: 'soft' },
  { id: 'v8', label: 'Cyber Pulse', badge: 'Glow Ring', styleTone: 'neon' },
  { id: 'v9', label: 'Dual Split', badge: 'Two-Tone Layout', styleTone: 'split' },
  { id: 'v10', label: 'Micro-Interactive', badge: 'Stateful Motion', styleTone: 'interactive' },
];

// Generate all 2,000 components organized into 100 batches of 20
export const ALL_COMPONENTS: VaultComponent[] = (() => {
  const list: VaultComponent[] = [];
  let counter = 1;

  for (const cat of CATEGORIES) {
    cat.archetypes.forEach((archetype, archIdx) => {
      VARIANT_MODIFIERS.forEach((variant, varIdx) => {
        const padded = String(counter).padStart(4, '0');
        const batchNumber = Math.ceil(counter / 20);
        const batchSlot = ((counter - 1) % 20) + 1;
        const slug = `${cat.id}-${archetype.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${variant.id}`;
        list.push({
          id: slug,
          codeId: `NV-${padded}`,
          numericId: counter,
          batchNumber,
          batchSlot,
          name: `${archetype} — ${variant.label}`,
          category: cat.id,
          categoryName: cat.name,
          archetype,
          archetypeIndex: archIdx,
          variant,
          variantIndex: varIdx,
          description: `Batch #${batchNumber} (${batchSlot}/20) • Production-ready ${archetype.toLowerCase()} with ${variant.label} (${variant.badge}) styling, dark/light mode, and responsive container breakpoints.`,
          tags: [
            `batch-${batchNumber}`,
            cat.name.split(' ')[0].toLowerCase(),
            variant.styleTone,
            variant.badge.toLowerCase(),
            'responsive',
            'dark-mode'
          ],
          responsiveFeatures: [
            'Stacks vertically under 420px mobile container',
            'Touch-friendly 44px hit targets on mobile',
            'Adaptive typography & horizontal overflow protection'
          ],
          a11yNotes: 'WAI-ARIA compliant roles, keyboard focus-visible rings, and AA/AAA contrast ratios.'
        });
        counter++;
      });
    });
  }
  return list;
})();

export const ALL_BATCHES: BatchMeta[] = Array.from({ length: 100 }, (_, i) => {
  const batchNumber = i + 1;
  const startId = (batchNumber - 1) * 20 + 1;
  const endId = batchNumber * 20;
  const firstComp = ALL_COMPONENTS[startId - 1];
  const lastComp = ALL_COMPONENTS[endId - 1];
  return {
    batchNumber,
    codeRange: `NV-${String(startId).padStart(4, '0')} – NV-${String(endId).padStart(4, '0')}`,
    title: `Batch ${String(batchNumber).padStart(3, '0')}: ${firstComp?.archetype ?? ''} & ${lastComp?.archetype ?? ''}`,
    category: firstComp?.category ?? 'inputs',
    categoryName: firstComp?.categoryName ?? 'Inputs & Forms',
    handcraftedReady: batchNumber === 1
  };
});
