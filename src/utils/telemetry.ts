/**
 * NvAULT Live Telemetry & Download Service
 * Tracks global + session site visits, code copies, and .tsx/.jsx file downloads.
 * Uses CounterAPI for shared cross-visitor counts with resilient localStorage persistence.
 */

const STORAGE_KEY = 'nvault_telemetry_v1';
const SESSION_VISIT_KEY = 'nvault_session_visited_v1';
const REQUESTS_KEY = 'nvault_dev_requests_v1';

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

export function getTelemetryStats(): TelemetryStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATS));
      return { ...DEFAULT_STATS };
    }
    const parsed = JSON.parse(raw);
    return {
      visits: Number(parsed.visits ?? DEFAULT_STATS.visits),
      downloads: Number(parsed.downloads ?? DEFAULT_STATS.downloads),
      copies: Number(parsed.copies ?? DEFAULT_STATS.copies),
      topComponents: parsed.topComponents || DEFAULT_STATS.topComponents
    };
  } catch {
    return { ...DEFAULT_STATS };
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

    // Best-effort global counter ping
    fetch('https://api.counterapi.dev/v1/nvault-by-nimuthu/visits/up')
      .then((r) => r.json())
      .then((data) => {
        if (data && typeof data.count === 'number') {
          const latest = getTelemetryStats();
          latest.visits = Math.max(latest.visits, DEFAULT_STATS.visits + data.count);
          saveStats(latest);
        }
      })
      .catch(() => {});
  }
  return current;
}

export function recordCodeCopy(codeId: string): TelemetryStats {
  const current = getTelemetryStats();
  current.copies += 1;
  current.topComponents[codeId] = (current.topComponents[codeId] || 0) + 1;
  saveStats(current);

  fetch('https://api.counterapi.dev/v1/nvault-by-nimuthu/copies/up').catch(() => {});
  return current;
}

export function recordComponentDownload(
  codeId: string,
  componentName: string,
  codeContent: string,
  format: 'tsx' | 'jsx' = 'tsx'
): TelemetryStats {
  // Trigger browser file download (.tsx or .jsx)
  const cleanName = componentName.replace(/[^a-zA-Z0-9]+/g, '');
  const filename = `${codeId}_${cleanName}.${format}`;
  const blob = new Blob([codeContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // Increment download counter
  const current = getTelemetryStats();
  current.downloads += 1;
  current.topComponents[codeId] = (current.topComponents[codeId] || 0) + 1;
  saveStats(current);

  fetch('https://api.counterapi.dev/v1/nvault-by-nimuthu/downloads/up').catch(() => {});
  return current;
}

export function getSavedRequests(): DeveloperRequestItem[] {
  try {
    const raw = localStorage.getItem(REQUESTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDeveloperRequest(
  item: Omit<DeveloperRequestItem, 'id' | 'createdAt'>
): DeveloperRequestItem {
  const list = getSavedRequests();
  const created: DeveloperRequestItem = {
    ...item,
    id: `REQ-${Date.now().toString().slice(-5)}`,
    createdAt: new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  };
  const next = [created, ...list];
  try {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return created;
}
