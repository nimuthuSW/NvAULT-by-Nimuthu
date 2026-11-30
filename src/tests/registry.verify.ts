/**
 * Automated Registry & Multi-Setting Verification Suite
 * Authored by qa_agent by rakkora
 */
import { ALL_COMPONENTS, CATEGORIES, VARIANT_MODIFIERS } from '../data/registry';
import { generateComponentCode } from '../utils/themeEngine';
import { getComponentManifest, exportFullRegistryIndex } from '../utils/registryApi';
import { sanitizeSearchQuery, validatePlaygroundSettings } from '../utils/securityGuard';

export interface QaVerificationReport {
  totalComponentsVerified: number;
  categoriesVerified: number;
  variantsVerified: number;
  uniqueCodeIds: boolean;
  codeGenPassed: boolean;
  securityChecksPassed: boolean;
}

export function runRegistryVerificationSuite(): QaVerificationReport {
  if (ALL_COMPONENTS.length !== 1500) {
    throw new Error(`Expected 1500 components, found ${ALL_COMPONENTS.length}`);
  }

  const codeIds = new Set(ALL_COMPONENTS.map((c) => c.codeId));
  const uniqueCodeIds = codeIds.size === 1500 && codeIds.has('NV-0001') && codeIds.has('NV-1500');

  const sampleManifest = getComponentManifest('NV-0001');
  const fullIndex = exportFullRegistryIndex();
  if ('error' in sampleManifest || fullIndex.totalComponents !== 1500) {
    throw new Error('Registry manifest verification failed');
  }

  const sampleCode = generateComponentCode(
    ALL_COMPONENTS[0],
    {
      theme: 'dark',
      viewport: 'mobile',
      accent: 'indigo',
      radius: 'xl',
      density: 'default'
    },
    'tsx'
  );

  const codeGenPassed = sampleCode.includes('export function') && sampleCode.includes('NV-0001');
  const securityChecksPassed =
    sanitizeSearchQuery('<script>alert(1)</script>NV-0042') === 'scriptalert(1)/scriptNV-0042' &&
    validatePlaygroundSettings({ theme: 'dark', viewport: 'mobile', accent: 'indigo' });

  return {
    totalComponentsVerified: ALL_COMPONENTS.length,
    categoriesVerified: CATEGORIES.length,
    variantsVerified: VARIANT_MODIFIERS.length,
    uniqueCodeIds,
    codeGenPassed,
    securityChecksPassed
  };
}
