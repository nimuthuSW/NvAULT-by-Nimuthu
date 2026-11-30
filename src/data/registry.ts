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

export interface VaultComponent {
  id: string;
  codeId: string;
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

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'inputs',
    name: 'Inputs & Forms',
    count: 200,
    description: 'Accessible inputs, OTP fields, command comboboxes, dropzones, and multi-step controls.',
    iconName: 'FormInput',
    archetypes: [
      'Aurax MediaGalleryDialog & Picker', 'OTP Verification Field', 'Command Search Bar', 'File Dropzone Upload',
      'Dual Range Slider', 'Multi-Tag Select', 'Currency & Crypto Input', 'Date Range Picker',
      'Color Swatch Picker', 'Credit Card Checkout Input', 'Phone Country Input', 'Password Strength Input',
      'Inline Editable Field', 'Rich Text Toolbar Input', 'Mention Autocomplete', 'Schedule Time Slot Picker',
      'Toggle Switch Group', 'Segmented Radio Pill', 'Stepper Counter Input', 'API Key Masked Input'
    ]
  },
  {
    id: 'buttons',
    name: 'Buttons & Actions',
    count: 150,
    description: 'Micro-interaction buttons, split dropdown triggers, async loaders, and floating action bars.',
    iconName: 'MousePointerClick',
    archetypes: [
      'Primary CTA Button', 'Split Action Dropdown', 'Async Loading Button', 'Copy to Clipboard Pill',
      'Floating Action Trigger', 'Social OAuth Button', 'Keyboard Shortcut Button', 'Magnetic Shine Button',
      'Destructive Hold Button', 'Toggle Bookmark Button', 'Icon Morph Action', 'Multi-Action Button Group',
      'Voice Record Trigger', 'Download Progress Button', 'Theme Switcher Pill'
    ]
  },
  {
    id: 'navigation',
    name: 'Navigation & Menus',
    count: 150,
    description: 'Responsive top navbars, collapsible sidebars, mobile bottom docks, and command palettes.',
    iconName: 'Compass',
    archetypes: [
      'Responsive Top Navbar', 'Collapsible App Sidebar', 'Mobile Bottom Tab Bar', 'Breadcrumb Trail',
      'Mega Menu Popover', 'Cursor Pagination Bar', 'Command Palette (⌘K)', 'Multi-Step Wizard Header',
      'Vertical Settings Tabs', 'Floating MacOS Dock', 'Contextual Action Bar', 'Workspace Switcher Menu',
      'Notification Bell Menu', 'Anchor Table of Contents', 'Filter Pill Sub-Navbar'
    ]
  },
  {
    id: 'cards',
    name: 'Cards & Containers',
    count: 150,
    description: 'Bento grid cells, SaaS pricing cards, user profile headers, and interactive media containers.',
    iconName: 'LayoutGrid',
    archetypes: [
      'Bento Feature Cell', 'SaaS Tier Pricing Card', 'Developer Profile Card', 'Article Preview Card',
      'Customer Testimonial Card', 'Remote Job Listing Card', 'Live Event Ticket Card', 'KPI Metric Summary Card',
      'Interactive Audio/Video Card', 'Project Milestone Card', 'Integration App Card', 'Changelog Release Card',
      'Team Member Bio Card', 'NFT / Digital Asset Card', 'Collapsible Accordion Card'
    ]
  },
  {
    id: 'data-display',
    name: 'Data Display & Tables',
    count: 150,
    description: 'Sortable data tables, kanban lanes, activity timelines, tree explorers, and code diffs.',
    iconName: 'Table2',
    archetypes: [
      'Sortable Enterprise Table', 'Kanban Task Column', 'Git Commit Timeline', 'Key-Value Description List',
      'File Tree Explorer', 'Feature Comparison Matrix', 'Real-Time Audit Log', 'Syntax Code Block',
      'Interactive JSON Inspector', 'Monthly Schedule Grid', 'Leaderboard Ranking List', 'API Endpoint Reference',
      'Diff Viewer Block', 'Environment Variable Table', 'Webhook Delivery Log'
    ]
  },
  {
    id: 'charts',
    name: 'Charts & Micro-Viz',
    count: 120,
    description: 'SVG sparklines, radial gauges, contribution heatmaps, usage quotas, and funnel metrics.',
    iconName: 'BarChart3',
    archetypes: [
      'Revenue Area Sparkline', 'KPI Delta Stat Card', 'Circular Quota Ring', 'Stacked Bar Breakdown',
      'Latency Gauge Meter', 'Contribution Heatmap Grid', 'Conversion Funnel Bar', 'Storage Usage Bar',
      'Live Ticker Tape', 'Multi-Axis Radar Widget', 'Uptime Status Strip', 'Cohort Retention Matrix'
    ]
  },
  {
    id: 'overlays',
    name: 'Overlays & Feedback',
    count: 130,
    description: 'Confirmation dialogs, slide-over drawers, stacked toasts, context menus, and mobile sheets.',
    iconName: 'Layers',
    archetypes: [
      ' Glass Modal Dialog', 'Slide-Over Detail Drawer', 'Stacked Toast Notification', 'Rich Profile Popover',
      'Keyboard Shortcut Tooltip', 'System Announcement Banner', 'Destructive Confirm Modal', 'Right-Click Context Menu',
      'Mobile Pull Bottom Sheet', 'Feature Spotlight Tour', 'Cookie Consent Floating Bar', 'Share Link Dialog',
      'Feedback Emoji Popover'
    ]
  },
  {
    id: 'marketing',
    name: 'Hero & Marketing',
    count: 150,
    description: 'High-converting SaaS heroes, bento grids, social proof clouds, FAQs, and newsletter footers.',
    iconName: 'Sparkles',
    archetypes: [
      'SaaS Split Hero Section', '3-Column Feature Grid', 'Bento Product Showcase', 'Trusted Logo Cloud',
      'Interactive FAQ Accordion', 'Gradient CTA Banner', 'Newsletter Capture Box', 'Multi-Column Mega Footer',
      'Plan Comparison Section', 'Founder Quote Spotlight', 'Stats Counter Banner', 'Video Demo Showcase',
      'Integration Ecosystem Ring', 'Customer Story Carousel', 'Launch Countdown Hero'
    ]
  },
  {
    id: 'auth',
    name: 'Auth & Onboarding',
    count: 100,
    description: 'Passkey logins, split sign-up screens, 2FA TOTP prompts, and workspace onboarding checklists.',
    iconName: 'ShieldCheck',
    archetypes: [
      'Passkey & OAuth Login', 'Split Screen Sign-Up', '2FA Authenticator Prompt', 'Magic Link Sent View',
      'Workspace Organization Picker', 'Onboarding Progress Checklist', 'Role & Permission Selector', 'Invite Team Members Modal',
      'Session Device Manager', 'API Token Generator Card'
    ]
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce UI',
    count: 80,
    description: 'Slide-out shopping carts, variant swatches, order tracking timelines, and verified review cards.',
    iconName: 'ShoppingBag',
    archetypes: [
      'Slide-Over Shopping Cart', 'Product Quick-View Card', 'Color & Size Swatch Picker', 'Order Summary Checkout',
      'Shipment Tracking Timeline', 'Verified Review Breakdown', 'Flash Promo Countdown Bar', 'Saved Wishlist Grid'
    ]
  },
  {
    id: 'ai-chat',
    name: 'AI & Chat Interfaces',
    count: 70,
    description: 'Multimodal prompt composers, streaming markdown bubbles, model switchers, and reasoning traces.',
    iconName: 'Bot',
    archetypes: [
      'Multimodal Prompt Composer', 'Streaming Response Bubble', 'LLM Model Switcher Pill', 'Source Citation Chip List',
      'Token & Cost Meter', 'Chain-of-Thought Accordion', 'Voice Waveform Visualizer'
    ]
  },
  {
    id: 'feedback-states',
    name: 'Empty & Skeleton States',
    count: 50,
    description: 'Zero-data illustrations, shimmer loading skeletons, 404 recovery blocks, and permission locks.',
    iconName: 'Loader',
    archetypes: [
      'Zero-Data Empty State', 'Shimmer Card Skeleton', '404 Diagnostic Recovery', 'Scheduled Maintenance Card',
      'RBAC Permission Locked View'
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

// Generate all 1,500 components deterministically
export const ALL_COMPONENTS: VaultComponent[] = (() => {
  const list: VaultComponent[] = [];
  let counter = 1;

  for (const cat of CATEGORIES) {
    cat.archetypes.forEach((archetype, archIdx) => {
      VARIANT_MODIFIERS.forEach((variant, varIdx) => {
        const padded = String(counter).padStart(4, '0');
        const slug = `${cat.id}-${archetype.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${variant.id}`;
        list.push({
          id: slug,
          codeId: `NV-${padded}`,
          name: `${archetype} — ${variant.label}`,
          category: cat.id,
          categoryName: cat.name,
          archetype,
          archetypeIndex: archIdx,
          variant,
          variantIndex: varIdx,
          description: `Production-ready ${archetype.toLowerCase()} engineered with the ${variant.label} (${variant.badge}) design system preset. Supports scoped dark/light themes and container-responsive breakpoints.`,
          tags: [
            cat.name.split(' ')[0].toLowerCase(),
            variant.styleTone,
            variant.badge.toLowerCase(),
            'responsive',
            'dark-mode',
            'a11y'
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
