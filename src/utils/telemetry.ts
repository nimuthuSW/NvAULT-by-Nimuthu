/**
 * NvAULT Live Telemetry & Download Service (Hardened by security_agent)
 * Tracks global + session site visits, code copies, and .tsx/.jsx file downloads.
 * Enforces strict schema validation, prototype-pollution protection, and fetch timeouts.
 */

const STORAGE_KEY = 'nvault_telemetry_v1';
const SESSION_VISIT_KEY = 'nvault_session_visited_v1';
const REQUESTS_KEY = 'nvault_dev_requests_v1';
const SAFE_CODE_ID_RE = /^NV-\d{4}$/;
const MAX_SAVED_REQUESTS = 50;

export interface TelemetryStats {
  visits: number;
  downloads: number;
  copies: number;
  topComponents: Record<string, number>;
}

export interface DeveloperRequestItem {
  id: string;
  title: string;
  category: string;
  priority: 'normal' | 'high' | 'urgent';
  description: string;
  contact: string;
  createdAt: string;
}

const DEFAULT_STATS: TelemetryStats = {
  visits: 1420,
  downloads: 640,
  copies: 1890,
  topComponents: {
    'NV-0001': 94,
    'NV-0011': 82,
    'NV-0021': 76
  }
};

type Listener = (stats: TelemetryStats) => void;
const listeners = new Set<Listener>();

function sanitizeCount(val: unknown, fallback: number): number {
  const n = Number(val);
  return Number.isFinite(n) && n >= 0 && n <= 1_000_000_000 ? Math.floor(n) : fallback;
}

function sanitizeTopComponents(raw: unknown): Record<string, number> {
  const clean: Record<string, number> = Object.create(null);
  for (const [k, v] of Object.entries(DEFAULT_STATS.topComponents)) {
    clean[k] = v;
  }
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    let count = 0;
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (count >= 2500) break;
      if (SAFE_CODE_ID_RE.test(k)) {
        clean[k] = sanitizeCount(v, 0);
        count++;
      }
    }
  }
  return clean;
}

function safeCounterPing(endpoint: string): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  return fetch(endpoint, {
    referrerPolicy: 'no-referrer',
    signal: controller.signal
  })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null)
    .finally(() => clearTimeout(timer));
}

export function getTelemetryStats(): TelemetryStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATS));
      return {
        ...DEFAULT_STATS,
        topComponents: sanitizeTopComponents(DEFAULT_STATS.topComponents)
      };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return {
        ...DEFAULT_STATS,
        topComponents: sanitizeTopComponents(DEFAULT_STATS.topComponents)
      };
    }
    return {
      visits: sanitizeCount(parsed.visits, DEFAULT_STATS.visits),
      downloads: sanitizeCount(parsed.downloads, DEFAULT_STATS.downloads),
      copies: sanitizeCount(parsed.copies, DEFAULT_STATS.copies),
      topComponents: sanitizeTopComponents(parsed.topComponents)
    };
  } catch {
    return {
      ...DEFAULT_STATS,
      topComponents: sanitizeTopComponents(DEFAULT_STATS.topComponents)
    };
  }
}

function saveStats(next: TelemetryStats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  listeners.forEach((fn) => fn(next));
}

export function subscribeTelemetry(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export async function recordSiteVisit(): Promise<TelemetryStats> {
  const current = getTelemetryStats();
  const alreadyVisited = sessionStorage.getItem(SESSION_VISIT_KEY);

  if (!alreadyVisited) {
    sessionStorage.setItem(SESSION_VISIT_KEY, '1');
    current.visits += 1;
    saveStats(current);

    safeCounterPing('https://api.counterapi.dev/v1/nvault-by-nimuthu/visits/up').then((data) => {
      if (data && typeof data.count === 'number' && Number.isFinite(data.count)) {
        const latest = getTelemetryStats();
        latest.visits = Math.max(latest.visits, DEFAULT_STATS.visits + Math.floor(data.count));
        saveStats(latest);
      }
    });
  }
  return current;
}

export function recordCodeCopy(codeId: string): TelemetryStats {
  const current = getTelemetryStats();
  current.copies += 1;
  if (SAFE_CODE_ID_RE.test(codeId)) {
    current.topComponents[codeId] = (current.topComponents[codeId] || 0) + 1;
  }
  saveStats(current);

  safeCounterPing('https://api.counterapi.dev/v1/nvault-by-nimuthu/copies/up');
  return current;
}

export function recordComponentDownload(
  codeId: string,
  componentName: string,
  codeContent: string,
  format: 'tsx' | 'jsx' = 'tsx'
): TelemetryStats {
  const safeCodeId = SAFE_CODE_ID_RE.test(codeId) ? codeId : 'NV-0000';
  const cleanName = componentName.replace(/[^a-zA-Z0-9]+/g, '').slice(0, 64) || 'Component';
  const safeFormat = format === 'jsx' ? 'jsx' : 'tsx';
  const filename = `${safeCodeId}_${cleanName}.${safeFormat}`;

  const blob = new Blob([codeContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  const current = getTelemetryStats();
  current.downloads += 1;
  current.topComponents[safeCodeId] = (current.topComponents[safeCodeId] || 0) + 1;
  saveStats(current);

  safeCounterPing('https://api.counterapi.dev/v1/nvault-by-nimuthu/downloads/up');
  return current;
}

function stripControlChars(input: string, maxLen: number): string {
  return String(input || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function getSavedRequests(): DeveloperRequestItem[] {
  try {
    const raw = localStorage.getItem(REQUESTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is DeveloperRequestItem =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          typeof item.category === 'string' &&
          (item.priority === 'normal' || item.priority === 'high' || item.priority === 'urgent')
      )
      .slice(0, MAX_SAVED_REQUESTS);
  } catch {
    return [];
  }
}

export function saveDeveloperRequest(
  item: Omit<DeveloperRequestItem, 'id' | 'createdAt'>
): DeveloperRequestItem {
  const list = getSavedRequests();
  const safePriority =
    item.priority === 'high' || item.priority === 'urgent' ? item.priority : 'normal';

  const created: DeveloperRequestItem = {
    id: `REQ-${Date.now().toString().slice(-5)}`,
    title: stripControlChars(item.title, 120) || 'Untitled Request',
    category: stripControlChars(item.category, 60) || 'Custom / Other',
    priority: safePriority,
    description:
      stripControlChars(item.description, 1500) ||
      'Custom component request submitted via NvAULT.',
    contact: stripControlChars(item.contact, 120) || 'Anonymous Developer',
    createdAt: new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  };
  const next = [created, ...list].slice(0, MAX_SAVED_REQUESTS);
  try {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return created;
}
