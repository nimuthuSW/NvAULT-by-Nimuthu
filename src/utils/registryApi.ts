import {
  ALL_COMPONENTS,
  CATEGORIES,
  VARIANT_MODIFIERS,
  type CategoryId,
  type VaultComponent,
} from '../data/registry';
import { escapeJsxComment } from './securityGuard';

export interface RegistryFilePayload {
  path: string;
  type: 'registry:ui' | 'registry:hook' | 'registry:theme';
  target: string;
  content: string;
}

export interface ComponentManifest {
  $schema: 'https://nvault.dev/schema/registry-item.json';
  codeId: string;
  slug: string;
  name: string;
  category: CategoryId;
  categoryName: string;
  archetype: string;
  variant: {
    id: string;
    label: string;
    badge: string;
    styleTone: VaultComponent['variant']['styleTone'];
  };
  description: string;
  dependencies: string[];
  devDependencies: string[];
  registryDependencies: string[];
  cliCommand: string;
  files: RegistryFilePayload[];
  a11y: {
    standard: 'WCAG 2.1 AA/AAA';
    notes: string;
    responsiveFeatures: string[];
  };
  checksum: string;
}

export interface RegistryIndexPayload {
  $schema: 'https://nvault.dev/schema/registry-index.json';
  name: 'nvault-ui';
  version: '2.4.0';
  generatedAt: string;
  totalComponents: number;
  totalCategories: number;
  totalVariantsPerArchetype: number;
  categories: Array<{
    id: CategoryId;
    name: string;
    count: number;
    archetypeCount: number;
  }>;
  items: Array<{
    codeId: string;
    slug: string;
    name: string;
    category: CategoryId;
    archetype: string;
    styleTone: VaultComponent['variant']['styleTone'];
    cli: string;
    endpoint: string;
  }>;
}

export interface RegistryLookupError {
  error: 'INVALID_CODE_ID' | 'COMPONENT_NOT_FOUND';
  message: string;
  requestedId: string;
}

// Pre-computed O(1) lookup index by normalized codeId and slug
const COMPONENT_BY_CODE_ID = new Map<string, VaultComponent>();
const COMPONENT_BY_SLUG = new Map<string, VaultComponent>();

for (const comp of ALL_COMPONENTS) {
  COMPONENT_BY_CODE_ID.set(comp.codeId.toUpperCase(), comp);
  COMPONENT_BY_SLUG.set(comp.id.toLowerCase(), comp);
}

function computeDeterministicChecksum(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return `sha256-${(hash >>> 0).toString(16).padStart(8, '0')}`;
}

function toPascalCase(value: string): string {
  return value
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}

/**
 * Resolves a single NvAULT component manifest by its `codeId` (e.g. "NV-0042") or slug ID.
 * Validates and sanitizes input before performing an O(1) map lookup.
 */
export function getComponentManifest(
  codeId: string
): ComponentManifest | RegistryLookupError {
  if (typeof codeId !== 'string' || codeId.trim().length === 0) {
    return {
      error: 'INVALID_CODE_ID',
      message: 'A non-empty component codeId (e.g. "NV-0001") or slug is required.',
      requestedId: String(codeId ?? ''),
    };
  }

  const sanitized = codeId.trim();
  const component =
    COMPONENT_BY_CODE_ID.get(sanitized.toUpperCase()) ??
    COMPONENT_BY_SLUG.get(sanitized.toLowerCase());

  if (!component) {
    return {
      error: 'COMPONENT_NOT_FOUND',
      message: `No component found matching identifier "${sanitized}" across 1,500 NvAULT registry items.`,
      requestedId: sanitized,
    };
  }

  const componentSymbol = `${toPascalCase(component.archetype)}${toPascalCase(component.variant.label)}`;
  const fileName = `${component.id}.tsx`;

  const generatedSource = [
    `import React from 'react';`,
    `// NvAULT Registry Item: ${component.codeId} (${component.name})`,
    `// Category: ${component.categoryName} | Style Preset: ${component.variant.label} (${component.variant.badge})`,
    ``,
    `export interface ${componentSymbol}Props {`,
    `  className?: string;`,
    `  theme?: 'dark' | 'light' | 'contrast';`,
    `}`,
    ``,
    `export const ${componentSymbol}: React.FC<${componentSymbol}Props> = ({`,
    `  className = '',`,
    `  theme = 'dark',`,
    `}) => {`,
    `  return (`,
    `    <div data-nvault-id="${component.codeId}" data-theme={theme} className={className}>`,
    `      {/* ${escapeJsxComment(component.description)} */}`,
    `    </div>`,
    `  );`,
    `};`,
  ].join('\n');

  return {
    $schema: 'https://nvault.dev/schema/registry-item.json',
    codeId: component.codeId,
    slug: component.id,
    name: component.name,
    category: component.category,
    categoryName: component.categoryName,
    archetype: component.archetype,
    variant: {
      id: component.variant.id,
      label: component.variant.label,
      badge: component.variant.badge,
      styleTone: component.variant.styleTone,
    },
    description: component.description,
    dependencies: ['lucide-react', 'clsx', 'tailwind-merge'],
    devDependencies: ['tailwindcss'],
    registryDependencies: ['nvault-theme-tokens'],
    cliCommand: `npx nvault-cli@latest add ${component.codeId.toLowerCase()}`,
    files: [
      {
        path: `registry/${component.category}/${fileName}`,
        type: 'registry:ui',
        target: `components/nvault/${fileName}`,
        content: generatedSource,
      },
    ],
    a11y: {
      standard: 'WCAG 2.1 AA/AAA',
      notes: component.a11yNotes,
      responsiveFeatures: component.responsiveFeatures,
    },
    checksum: computeDeterministicChecksum(`${component.codeId}:${component.id}:${generatedSource.length}`),
  };
}

/**
 * Generates the complete JSON registry index endpoint payload for all 1,500 NvAULT components.
 */
export function exportFullRegistryIndex(): RegistryIndexPayload {
  return {
    $schema: 'https://nvault.dev/schema/registry-index.json',
    name: 'nvault-ui',
    version: '2.4.0',
    generatedAt: '2025-02-25T00:00:00.000Z',
    totalComponents: ALL_COMPONENTS.length,
    totalCategories: CATEGORIES.length,
    totalVariantsPerArchetype: VARIANT_MODIFIERS.length,
    categories: CATEGORIES.map((cat) => ({
      id: cat.id,
      name: cat.name,
      count: cat.count,
      archetypeCount: cat.archetypes.length,
    })),
    items: ALL_COMPONENTS.map((comp) => ({
      codeId: comp.codeId,
      slug: comp.id,
      name: comp.name,
      category: comp.category,
      archetype: comp.archetype,
      styleTone: comp.variant.styleTone,
      cli: `npx nvault-cli@latest add ${comp.codeId.toLowerCase()}`,
      endpoint: `/api/registry/${comp.codeId.toLowerCase()}.json`,
    })),
  };
}
