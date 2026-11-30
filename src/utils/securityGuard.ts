/**
 * Security & Sanitization Guardrails for NvAULT Code Export & Search
 * Authored by security_agent by rakkora
 */

const ALLOWED_THEMES = new Set(['dark', 'light', 'contrast']);
const ALLOWED_VIEWPORTS = new Set(['mobile', 'tablet', 'desktop']);
const ALLOWED_ACCENTS = new Set(['indigo', 'emerald', 'rose', 'amber', 'violet', 'cyan']);

export function sanitizeSearchQuery(raw: string): string {
  // Strip control characters and potential HTML/script injection tokens
  return raw
    .replace(/[\u0000-\u001F\u007F<>`"']/g, '')
    .slice(0, 120)
    .trim();
}

export function escapeJsxComment(input: string): string {
  // Prevent comment-breakout sequences inside generated TSX/JSX headers
  return input.replace(/\*\//g, '* /').replace(/\/\*/g, '/ *');
}

export function validatePlaygroundSettings(input: {
  theme: string;
  viewport: string;
  accent: string;
}): boolean {
  return (
    ALLOWED_THEMES.has(input.theme) &&
    ALLOWED_VIEWPORTS.has(input.viewport) &&
    ALLOWED_ACCENTS.has(input.accent)
  );
}
