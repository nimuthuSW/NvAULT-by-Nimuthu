import React, { useState, useMemo, useRef } from 'react';
import {
  Folder, FolderOpen, FolderPlus, Upload, Trash2, RotateCcw, Search,
  Grid, List, Check, X, Image as ImageIcon, Film, FileText, ChevronRight,
  ChevronDown, RefreshCw, Filter, Eye, PanelRightClose, PanelRightOpen,
  Edit3, Ruler, Copy, Code2, Sparkles, Star, MoreVertical
} from 'lucide-react';
import { PlaygroundSettings } from '../data/registry';

// Raw source imports of your exact Aurax MediaLibrary files
import rawMediaGalleryDialog from '../aurax-media-library/MediaGalleryDialog.js?raw';
import rawMediaPickerField from '../aurax-media-library/MediaPickerField.js?raw';
import rawImageSize from '../aurax-media-library/imageSize.js?raw';
import rawMediaApi from '../aurax-media-library/mediaApi.js?raw';

const BLUE = '#1b74ff';

export interface AuraxFolder {
  id: number;
  name: string;
  parentId: number | null;
  fileCount: number;
}

export interface AuraxFile {
  id: number;
  name: string;
  url: string;
  mimeType: string;
  size: number;
  width: number;
  height: number;
  alt: string;
  folderId: number | null;
  trashed: boolean;
  createdAt: string;
}

const INITIAL_FOLDERS: AuraxFolder[] = [
  { id: 101, name: 'Tour Galleries (1200×800)', parentId: null, fileCount: 4 },
  { id: 102, name: 'Hero Banners (1920×600)', parentId: null, fileCount: 2 },
  { id: 103, name: 'Luxury Hotels & Villas', parentId: null, fileCount: 3 },
  { id: 104, name: 'Day-by-Day Highlights', parentId: 101, fileCount: 2 }
];

const INITIAL_FILES: AuraxFile[] = [
  {
    id: 1,
    name: 'sigiriya-fortress-sunrise.jpg',
    url: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80',
    mimeType: 'image/jpeg',
    size: 428500,
    width: 1200,
    height: 800,
    alt: 'Sigiriya Rock Fortress aerial view at sunrise',
    folderId: null,
    trashed: false,
    createdAt: '2026-11-12T09:15:00Z'
  },
  {
    id: 2,
    name: 'ella-nine-arch-bridge.jpg',
    url: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80',
    mimeType: 'image/jpeg',
    size: 512400,
    width: 1200,
    height: 800,
    alt: 'Blue highland train crossing Nine Arch Bridge in Ella',
    folderId: null,
    trashed: false,
    createdAt: '2026-11-11T14:20:00Z'
  },
  {
    id: 3,
    name: 'mirissa-coast-hero-1920x600.jpg',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    mimeType: 'image/jpeg',
    size: 684200,
    width: 1920,
    height: 600,
    alt: 'Southern palm coast hero panoramic banner',
    folderId: null,
    trashed: false,
    createdAt: '2026-11-10T11:05:00Z'
  },
  {
    id: 4,
    name: 'yala-leopard-encounter.jpg',
    url: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80',
    mimeType: 'image/jpeg',
    size: 389100,
    width: 1200,
    height: 800,
    alt: 'Sri Lankan leopard resting in Yala National Park',
    folderId: null,
    trashed: false,
    createdAt: '2026-11-09T16:40:00Z'
  },
  {
    id: 5,
    name: 'galle-fort-heritage-villa.jpg',
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    mimeType: 'image/jpeg',
    size: 462000,
    width: 1200,
    height: 800,
    alt: 'Courtyard pool at Galle Fort heritage boutique hotel',
    folderId: 101,
    trashed: false,
    createdAt: '2026-11-08T08:00:00Z'
  },
  {
    id: 6,
    name: 'aurax-signature-itinerary.pdf',
    url: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80',
    mimeType: 'application/pdf',
    size: 1450000,
    width: 800,
    height: 800,
    alt: '14-Day Signature Island Tour PDF Document',
    folderId: null,
    trashed: false,
    createdAt: '2026-11-05T10:30:00Z'
  }
];

const formatSize = (bytes: number) => {
  if (!bytes) return '—';
  const units = ['B', 'KB', 'MB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
};

const formatDate = (value: string) => {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return '—';
  }
};

const parseSize = (value: string | null) => {
  if (!value || value === 'none') return null;
  const match = String(value).match(/(\d+)\s*[x×]\s*(\d+)/i);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
};

const formatDimensions = ({ width, height }: { width: number; height: number }) =>
  `${width} × ${height}`;

const matchesSize = (
  file: { width?: number; height?: number } | null,
  size: { width: number; height: number } | null
) => !size || (Number(file?.width) === size.width && Number(file?.height) === size.height);

const readImageSize = (file: File): Promise<{ width: number; height: number } | null> =>
  new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      resolve(null);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });

interface AuraxMediaShowcaseProps {
  settings: PlaygroundSettings;
}

export const AuraxMediaLibraryShowcase: React.FC<AuraxMediaShowcaseProps> = ({
  settings
}) => {
  const darkMode = settings.theme !== 'light';
  const isMobile = settings.viewport === 'mobile';

  // Main showcase mode: Gallery Dialog vs MediaPickerField vs Exact Source Code
  const [activeMode, setActiveMode] = useState<'dialog' | 'picker' | 'code'>('dialog');
  const [codeTab, setCodeTab] = useState<'MediaGalleryDialog.js' | 'MediaPickerField.js' | 'imageSize.js' | 'mediaApi.js'>('MediaGalleryDialog.js');
  const [copiedCode, setCopiedCode] = useState(false);

  // MediaGalleryDialog state (mirrors your exact component)
  const [ folders, setFolders ] = useState<AuraxFolder[]>(INITIAL_FOLDERS);
  const [ files, setFiles ] = useState<AuraxFile[]>(INITIAL_FILES);
  const [ folderId, setFolderId ] = useState<number | null>(null);
  const [ searchInput, setSearchInput ] = useState('');
  const [ type, setType ] = useState<'all' | 'image' | 'video' | 'document'>('all');
  const [ scope, setScope ] = useState<'media' | 'trash'>('media');
  const [ sort, setSort ] = useState<'name' | '-name' | '-createdAt' | 'createdAt' | '-size' | 'size'>('-createdAt');
  const [ selected, setSelected ] = useState<number[]>([1, 2]);
  const [ view, setView ] = useState<'grid' | 'list'>('grid');
  const [ panelOpen, setPanelOpen ] = useState(true);
  const [ requiredSizeStr, setRequiredSizeStr ] = useState<string>('1200 x 800');
  const [ creatingFolder, setCreatingFolder ] = useState(false);
  const [ newFolderName, setNewFolderName ] = useState('');
  const [ renameTarget, setRenameTarget ] = useState<{ kind: 'folder' | 'file'; id: number } | null>(null);
  const [ renameValue, setRenameValue ] = useState('');
  const [ error, setError ] = useState<string | null>(null);

  // Drag-and-drop state
  const [ dragIds, setDragIds ] = useState<number[]>([]);
  const [ dragOverFolder, setDragOverFolder ] = useState<number | null>(null);

  // VS Code Tree view state (`expanded` & `focusedRow`)
  const [ expanded, setExpanded ] = useState<Record<number, boolean>>({ 101: true });
  const [ focusedRow, setFocusedRow ] = useState<string | null>(null);

  // MediaPickerField state
  const [ pickedFiles, setPickedFiles ] = useState<AuraxFile[]>([
    INITIAL_FILES[0],
    INITIAL_FILES[1],
    INITIAL_FILES[3]
  ]);
  const [ spotlightUrl, setSpotlightUrl ] = useState<string>(INITIAL_FILES[0].url);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const treeRef = useRef<HTMLDivElement | null>(null);

  const requiredSize = useMemo(() => parseSize(requiredSizeStr), [requiredSizeStr]);
  const trashed = scope === 'trash';

  // Breadcrumbs trail
  const breadcrumbs = useMemo(() => {
    const trail: { id: number | null; name: string }[] = [{ id: null, name: trashed ? 'Recycle bin' : 'All media' }];
    if (folderId !== null && !trashed) {
      const current = folders.find((f) => f.id === folderId);
      if (current) {
        if (current.parentId) {
          const parent = folders.find((f) => f.id === current.parentId);
          if (parent) trail.push({ id: parent.id, name: parent.name });
        }
        trail.push({ id: current.id, name: current.name });
      }
    }
    return trail;
  }, [folderId, folders, trashed]);

  const currentFolders = useMemo(() => {
    if (trashed) return [];
    return folders.filter((f) => f.parentId === folderId);
  }, [folders, folderId, trashed]);

  const currentFiles = useMemo(() => {
    return files
      .filter((file) => {
        if (trashed ? !file.trashed : file.trashed) return false;
        if (!trashed && file.folderId !== folderId) return false;
        if (type === 'image' && !file.mimeType.startsWith('image/')) return false;
        if (type === 'video' && !file.mimeType.startsWith('video/')) return false;
        if (type === 'document' && !file.mimeType.includes('pdf')) return false;
        if (searchInput.trim()) {
          const q = searchInput.toLowerCase();
          return file.name.toLowerCase().includes(q) || file.alt.toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name);
        if (sort === '-name') return b.name.localeCompare(a.name);
        if (sort === '-size') return b.size - a.size;
        if (sort === 'size') return a.size - b.size;
        if (sort === 'createdAt') return a.createdAt.localeCompare(b.createdAt);
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [files, trashed, folderId, type, searchInput, sort]);

  const selectedFiles = useMemo(
    () => files.filter((file) => selected.includes(file.id)),
    [files, selected]
  );

  const detail = selectedFiles[selectedFiles.length - 1] ?? null;

  const misfits = useMemo(
    () => (requiredSize ? selectedFiles.filter((file) => !matchesSize(file, requiredSize)) : []),
    [selectedFiles, requiredSize]
  );

  const actualSize = (file: AuraxFile) =>
    file.width && file.height ? `${formatDimensions(file)} px` : 'size unknown';

  const toggleSelect = (file: AuraxFile) => {
    setSelected((current) =>
      current.includes(file.id) ? current.filter((id) => id !== file.id) : [...current, file.id]
    );
  };

  const openFolder = (id: number | null) => {
    setSelected([]);
    setFolderId(id);
  };

  const handleRealFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    let rawFiles = Array.from(input.files ?? []);
    if (!rawFiles.length) return;
    setError(null);

    if (requiredSize) {
      const measured = await Promise.all(
        rawFiles.map(async (file) => ({ file, size: await readImageSize(file) }))
      );
      const rejected = measured.filter(({ size }) => !matchesSize(size, requiredSize));
      rawFiles = measured.filter(({ size }) => matchesSize(size, requiredSize)).map(({ file }) => file);

      if (rejected.length) {
        const list = rejected
          .map(({ file, size }) => `${file.name} (${size ? formatDimensions(size) : 'unreadable'})`)
          .join(', ');
        setError(
          `Not uploaded — images here must be exactly ${formatDimensions(requiredSize)} px: ${list}.`
        );
      }
      if (!rawFiles.length) {
        input.value = '';
        return;
      }
    }

    const newlyAdded: AuraxFile[] = await Promise.all(
      rawFiles.map(async (f, idx) => {
        const dim = (await readImageSize(f)) ?? requiredSize ?? { width: 1200, height: 800 };
        return {
          id: Date.now() + idx,
          name: f.name,
          url: URL.createObjectURL(f),
          mimeType: f.type || 'image/jpeg',
          size: f.size,
          width: dim.width,
          height: dim.height,
          alt: f.name.replace(/\.[^.]+$/, ''),
          folderId,
          trashed: false,
          createdAt: new Date().toISOString()
        };
      })
    );

    setFiles((prev) => [...newlyAdded, ...prev]);
    setSelected(newlyAdded.map((n) => n.id));
    input.value = '';
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const created: AuraxFolder = {
      id: Date.now(),
      name: newFolderName.trim(),
      parentId: folderId,
      fileCount: 0
    };
    setFolders((prev) => [...prev, created]);
    setNewFolderName('');
    setCreatingFolder(false);
  };

  const handleRename = () => {
    if (!renameValue.trim() || !renameTarget) return;
    if (renameTarget.kind === 'folder') {
      setFolders((prev) =>
        prev.map((f) => (f.id === renameTarget.id ? { ...f, name: renameValue.trim() } : f))
      );
    } else {
      setFiles((prev) =>
        prev.map((f) => (f.id === renameTarget.id ? { ...f, name: renameValue.trim() } : f))
      );
    }
    setRenameTarget(null);
  };

  const handleTrashSelection = () => {
    setFiles((prev) =>
      prev.map((f) => (selected.includes(f.id) ? { ...f, trashed: true } : f))
    );
    setSelected([]);
  };

  const handleRestoreSelection = () => {
    setFiles((prev) =>
      prev.map((f) => (selected.includes(f.id) ? { ...f, trashed: false } : f))
    );
    setSelected([]);
  };

  const handleDragStart = (event: React.DragEvent, file: AuraxFile) => {
    const ids = selected.includes(file.id) ? selected : [file.id];
    setDragIds(ids);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(ids.join(',')));
  };

  const handleDragEnd = () => {
    setDragIds([]);
    setDragOverFolder(null);
  };

  const handleDropOnFolder = (event: React.DragEvent, targetFolderId: number | null) => {
    event.preventDefault();
    setDragOverFolder(null);
    if (!dragIds.length || targetFolderId === folderId) return;
    setFiles((prev) =>
      prev.map((f) => (dragIds.includes(f.id) ? { ...f, folderId: targetFolderId } : f))
    );
    setDragIds([]);
    setSelected([]);
  };

  // VS Code Explorer tree rows (list view)
  const treeRows = useMemo(() => {
    const rows: Array<
      | { key: string; kind: 'folder'; item: AuraxFolder; depth: number }
      | { key: string; kind: 'file'; item: AuraxFile; depth: number }
      | { key: string; kind: 'note'; text: string; depth: number }
    > = [];

    const walk = (parentId: number | null, depth: number) => {
      const subFolders = folders.filter((f) => f.parentId === parentId);
      const subFiles = files.filter(
        (f) => f.folderId === parentId && (trashed ? f.trashed : !f.trashed)
      );

      subFolders.forEach((folder) => {
        rows.push({ key: `folder-${folder.id}`, kind: 'folder', item: folder, depth });
        if (expanded[folder.id]) {
          const childFolders = folders.filter((cf) => cf.parentId === folder.id);
          const childFiles = files.filter((cf) => cf.folderId === folder.id && !cf.trashed);
          if (!childFolders.length && !childFiles.length) {
            rows.push({ key: `empty-${folder.id}`, kind: 'note', text: 'Empty', depth: depth + 1 });
          } else {
            walk(folder.id, depth + 1);
          }
        }
      });

      subFiles.forEach((file) => {
        rows.push({ key: `file-${file.id}`, kind: 'file', item: file, depth });
      });
    };

    walk(folderId, 0);
    return rows;
  }, [folders, files, folderId, expanded, trashed]);

  const rawSourceMap = {
    'MediaGalleryDialog.js': rawMediaGalleryDialog,
    'MediaPickerField.js': rawMediaPickerField,
    'imageSize.js': rawImageSize,
    'mediaApi.js': rawMediaApi
  };

  return (
    <div
      className={`rounded-2xl border overflow-hidden shadow-2xl transition-colors ${
        darkMode
          ? 'bg-[#111318] border-zinc-800 text-zinc-100'
          : 'bg-white border-zinc-200 text-zinc-900'
      }`}
    >
      {/* Top Mode Header */}
      <div
        className={`px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          darkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            style={{ backgroundColor: 'rgba(27,116,255,0.15)', color: BLUE }}
            className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold border border-blue-500/30"
          >
            NV-AURAX
          </span>
          <h2 className="text-sm font-bold">
            Aurax Media Gallery & Dimension-Locked Picker
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Dimension Lock Selector (`requiredSize`) */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-zinc-400 hidden sm:inline">requiredSize:</span>
            <select
              value={requiredSizeStr}
              onChange={(e) => setRequiredSizeStr(e.target.value)}
              className={`px-2 py-1 rounded-lg text-xs font-mono border ${
                darkMode
                  ? 'bg-zinc-950 border-zinc-800 text-zinc-200'
                  : 'bg-white border-zinc-300 text-zinc-800'
              }`}
            >
              <option value="1200 x 800">1200 × 800 px (Gallery 3:2)</option>
              <option value="1920 x 600">1920 × 600 px (Hero Banner)</option>
              <option value="800 x 800">800 × 800 px (Square 1:1)</option>
              <option value="none">null (Allow any size)</option>
            </select>
          </div>

          {/* Switch between Dialog, PickerField, and Raw Source */}
          <div className="inline-flex rounded-lg p-0.5 bg-zinc-950/90 border border-zinc-800 text-xs">
            <button
              type="button"
              onClick={() => setActiveMode('dialog')}
              style={activeMode === 'dialog' ? { backgroundColor: BLUE } : undefined}
              className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                activeMode === 'dialog' ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              MediaGalleryDialog
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('picker')}
              style={activeMode === 'picker' ? { backgroundColor: BLUE } : undefined}
              className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                activeMode === 'picker' ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              MediaPickerField ({pickedFiles.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('code')}
              className={`px-2.5 py-1 rounded-md font-mono font-medium transition cursor-pointer ${
                activeMode === 'code'
                  ? 'bg-indigo-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Exact Source (4)
            </button>
          </div>
        </div>
      </div>

      {/* MODE 1: Interactive MediaGalleryDialog (Exact layout & behavior from your code) */}
      {activeMode === 'dialog' && (
        <div className="flex flex-col">
          {/* Toolbar: Upload, New folder, Refresh, (Everything), (All media), Search */}
          <div
            className={`px-4 sm:px-6 pt-3 pb-2.5 border-b space-y-2.5 ${
              darkMode ? 'border-zinc-800' : 'border-zinc-200'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={trashed}
                onClick={() => fileInputRef.current?.click()}
                style={{ backgroundColor: BLUE }}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5 hover:opacity-90 disabled:opacity-40 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload</span>
              </button>

              <button
                type="button"
                disabled={trashed}
                onClick={() => setCreatingFolder((v) => !v)}
                style={{ backgroundColor: BLUE }}
                title="New folder"
                className="p-2 rounded-lg text-white hover:opacity-90 disabled:opacity-40 cursor-pointer"
              >
                <FolderPlus className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setError(null)}
                style={{ backgroundColor: BLUE }}
                title="Refresh"
                className="p-2 rounded-lg text-white hover:opacity-90 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              {/* ( Everything ) Type Filter */}
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                style={{ backgroundColor: BLUE }}
                aria-label="Filter media by file type"
                className="px-3 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
              >
                <option value="all">( Everything )</option>
                <option value="image">( Images )</option>
                <option value="video">( Videos )</option>
                <option value="document">( Documents )</option>
              </select>

              {/* ( All media / Recycle bin ) Scope Filter */}
              <select
                value={scope}
                onChange={(e) => {
                  setScope(e.target.value as any);
                  setSelected([]);
                }}
                style={{ backgroundColor: BLUE }}
                aria-label="Filter media by scope"
                className="px-3 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
              >
                <option value="media">( All media )</option>
                <option value="trash">( Recycle bin )</option>
              </select>

              {/* Search in current folder */}
              <div className="flex items-stretch ml-auto w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search in current folder"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className={`flex-1 px-3 py-1.5 text-xs rounded-l-lg border focus:outline-none ${
                    darkMode
                      ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
                      : 'bg-white border-zinc-300 text-zinc-900'
                  }`}
                />
                <button
                  type="button"
                  className={`px-3 border border-l-0 rounded-r-lg flex items-center justify-center ${
                    darkMode ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-zinc-100'
                  }`}
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Required Size Banner (`requiredSize`) */}
            {requiredSize && (
              <div
                style={{
                  backgroundColor: darkMode ? 'rgba(27,116,255,0.15)' : '#eaf2ff'
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: BLUE }} />
                <span className="font-medium">
                  This field needs images of exactly{' '}
                  <strong>{formatDimensions(requiredSize)} px</strong>. Other sizes can&apos;t be
                  uploaded or inserted here.
                </span>
              </div>
            )}

            {/* Inline Create Folder Bar */}
            {creatingFolder && (
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  autoFocus
                  placeholder="Folder name"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                  className={`px-3 py-1.5 text-xs rounded-lg border ${
                    darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleCreateFolder}
                  style={{ backgroundColor: BLUE }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setCreatingFolder(false)}
                  className="px-2.5 py-1.5 rounded-lg text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              hidden
              multiple
              accept="image/*"
              onChange={handleRealFileUpload}
            />
          </div>

          {/* Breadcrumb + Sort + Actions + Grid/Tree View + Toggle Details Panel */}
          <div
            className={`px-4 sm:px-6 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-xs ${
              darkMode ? 'border-zinc-800' : 'border-zinc-200'
            }`}
          >
            {/* Droppable Breadcrumbs */}
            <div className="flex items-center gap-1 flex-wrap">
              <ImageIcon className="w-4 h-4 mr-1" style={{ color: BLUE }} />
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <div
                    key={String(crumb.id ?? 'root')}
                    onDragOver={(e) => {
                      if (!dragIds.length || isLast) return;
                      e.preventDefault();
                    }}
                    onDrop={(e) => !isLast && handleDropOnFolder(e, crumb.id)}
                    className="flex items-center gap-1"
                  >
                    {idx > 0 && <span className="text-zinc-500">/</span>}
                    <button
                      type="button"
                      disabled={isLast}
                      onClick={() => !isLast && openFolder(crumb.id)}
                      style={!isLast ? { color: BLUE } : undefined}
                      className={`${
                        isLast ? 'font-semibold cursor-default' : 'hover:underline cursor-pointer'
                      }`}
                    >
                      {crumb.name}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Controls: Sort, Grid/VSCode Tree View, Panel Toggle */}
            <div className="flex items-center gap-2">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
                aria-label="Sort media items"
                className={`px-2.5 py-1 rounded-lg border text-xs ${
                  darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-300'
                }`}
              >
                <option value="-createdAt">Newest first</option>
                <option value="createdAt">Oldest first</option>
                <option value="name">Name (A-Z)</option>
                <option value="-name">Name (Z-A)</option>
                <option value="-size">Largest first</option>
                <option value="size">Smallest first</option>
              </select>

              {/* Grid vs VS Code Tree List Toggle */}
              <div
                className={`inline-flex rounded-lg border p-0.5 ${
                  darkMode ? 'border-zinc-800' : 'border-zinc-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setView('grid')}
                  title="Grid view"
                  style={view === 'grid' ? { color: BLUE } : undefined}
                  className="p-1 rounded cursor-pointer"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setView('list')}
                  title="VS Code Explorer Tree view"
                  style={view === 'list' ? { color: BLUE } : undefined}
                  className="p-1 rounded cursor-pointer"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {!isMobile && (
                <button
                  type="button"
                  onClick={() => setPanelOpen((v) => !v)}
                  title={panelOpen ? 'Hide details panel' : 'Show details panel'}
                  className={`p-1.5 rounded-lg border cursor-pointer ${
                    darkMode ? 'border-zinc-800' : 'border-zinc-300'
                  }`}
                >
                  {panelOpen ? (
                    <PanelRightClose className="w-4 h-4" />
                  ) : (
                    <PanelRightOpen className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Body: Main Explorer + Right Details Panel */}
          <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} min-h-[380px]`}>
            {/* Left/Center Content */}
            <div className="flex-1 p-4 overflow-y-auto">
              {error && (
                <div className="mb-3 px-3 py-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-medium">
                  {error}
                </div>
              )}

              {view === 'grid' ? (
                <div
                  className="grid gap-3"
                  style={{
                    gridTemplateColumns: `repeat(auto-fill, minmax(${isMobile ? 110 : 150}px, 1fr))`
                  }}
                >
                  {/* Folder Tiles (Supports Drag-and-Drop!) */}
                  {currentFolders.map((folder) => {
                    const isOver = dragOverFolder === folder.id;
                    return (
                      <div
                        key={`folder-${folder.id}`}
                        onClick={() => openFolder(folder.id)}
                        onDragOver={(e) => {
                          if (!dragIds.length) return;
                          e.preventDefault();
                          setDragOverFolder(folder.id);
                        }}
                        onDragLeave={() =>
                          setDragOverFolder((id) => (id === folder.id ? null : id))
                        }
                        onDrop={(e) => handleDropOnFolder(e, folder.id)}
                        style={{
                          outline: isOver ? `2px dashed ${BLUE}` : 'none'
                        }}
                        className={`group relative rounded-[10px] aspect-[3/2] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition ${
                          darkMode
                            ? 'bg-white/[0.06] hover:bg-white/[0.12]'
                            : 'bg-[#f5f6f8] hover:bg-[#eceff3]'
                        }`}
                      >
                        <FolderOpen
                          className="w-11 h-11"
                          style={{ color: darkMode ? '#c9d3e0' : '#5b6b80' }}
                        />
                        <span className="text-xs font-medium px-2 truncate max-w-full">
                          {folder.name}
                        </span>
                      </div>
                    );
                  })}

                  {/* File Tiles (Shows red dimension badge when !fits, blue check circle when selected) */}
                  {currentFiles.map((file) => {
                    const isSelected = selected.includes(file.id);
                    const isImage = file.mimeType.startsWith('image/');
                    const fits = matchesSize(file, requiredSize);

                    return (
                      <div
                        key={`file-${file.id}`}
                        onClick={() => toggleSelect(file)}
                        draggable={!trashed}
                        onDragStart={(e) => handleDragStart(e, file)}
                        onDragEnd={handleDragEnd}
                        style={{
                          opacity: dragIds.includes(file.id) ? 0.4 : fits ? 1 : 0.55,
                          outline: isSelected ? `2px solid ${BLUE}` : 'none',
                          outlineOffset: '-2px'
                        }}
                        className={`relative rounded-[10px] aspect-[3/2] overflow-hidden flex flex-col cursor-pointer transition ${
                          darkMode
                            ? 'bg-white/[0.06] hover:bg-white/[0.12]'
                            : 'bg-[#f5f6f8] hover:bg-[#eceff3]'
                        }`}
                      >
                        <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
                          {isImage ? (
                            <img
                              src={file.url}
                              alt={file.alt}
                              className="w-full h-full object-cover block"
                            />
                          ) : (
                            <FileText className="w-10 h-10 text-zinc-400" />
                          )}
                        </div>

                        <div
                          className={`px-2 py-1 text-[11px] truncate ${
                            darkMode ? 'bg-black/30' : 'bg-white'
                          }`}
                        >
                          {file.name}
                        </div>

                        {/* Red badge on top-left when image doesn't match requiredSize */}
                        {!fits && (
                          <span
                            style={{ backgroundColor: 'rgba(211,47,47,0.92)' }}
                            className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold text-white"
                          >
                            {actualSize(file)}
                          </span>
                        )}

                        {/* Blue Check Circle on top-right when selected */}
                        {isSelected && (
                          <span
                            style={{ backgroundColor: BLUE }}
                            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white shadow"
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* VS Code Explorer Tree View (`renderTree` with indentation guides & color-coded icons) */
                <div
                  ref={treeRef}
                  role="tree"
                  className={`rounded-lg border overflow-hidden text-xs ${
                    darkMode ? 'border-zinc-800' : 'border-zinc-200'
                  }`}
                >
                  <div
                    className={`h-7 pl-8 pr-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider border-b ${
                      darkMode
                        ? 'bg-white/[0.03] border-zinc-800 text-zinc-400'
                        : 'bg-[#fbfcfd] border-zinc-200 text-zinc-500'
                    }`}
                  >
                    <span>Name</span>
                    <div className="flex items-center gap-6">
                      <span className="w-20 text-right">Size</span>
                      {!isMobile && <span className="w-28 text-right">Added</span>}
                    </div>
                  </div>

                  <div className="py-1">
                    {treeRows.map((row) => {
                      const pad = 8 + row.depth * 16;
                      if (row.kind === 'note') {
                        return (
                          <div
                            key={row.key}
                            style={{ paddingLeft: `${pad + 22}px` }}
                            className="h-6 flex items-center italic text-zinc-500"
                          >
                            {row.text}
                          </div>
                        );
                      }

                      const isFolder = row.kind === 'folder';
                      const isOpen = isFolder && Boolean(expanded[row.item.id]);
                      const isSelected = !isFolder && selected.includes(row.item.id);
                      const fits =
                        isFolder || matchesSize(row.item as AuraxFile, requiredSize);

                      return (
                        <div
                          key={row.key}
                          onClick={() => {
                            setFocusedRow(row.key);
                            if (isFolder) {
                              setExpanded((curr) => ({
                                ...curr,
                                [row.item.id]: !curr[row.item.id]
                              }));
                            } else {
                              toggleSelect(row.item as AuraxFile);
                            }
                          }}
                          style={{
                            paddingLeft: `${pad}px`,
                            opacity: fits ? 1 : 0.55,
                            backgroundColor: isSelected
                              ? darkMode
                                ? 'rgba(27,116,255,0.24)'
                                : '#e4edfb'
                              : undefined
                          }}
                          className="relative h-7 pr-3 flex items-center gap-1.5 cursor-pointer select-none hover:bg-white/[0.04]"
                        >
                          <span className="w-4 flex justify-center shrink-0">
                            {isFolder &&
                              (isOpen ? (
                                <ChevronDown className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5" />
                              ))}
                          </span>

                          {isFolder ? (
                            <Folder className="w-4 h-4 shrink-0 text-[#dcb67a] fill-[#dcb67a]/30" />
                          ) : (row.item as AuraxFile).mimeType.startsWith('image/') ? (
                            <ImageIcon className="w-4 h-4 shrink-0 text-[#a074c4]" />
                          ) : (
                            <FileText className="w-4 h-4 shrink-0 text-[#e5534b]" />
                          )}

                          <span className="flex-1 truncate">
                            {row.item.name}
                            {!fits && (
                              <span className="ml-2 text-[11px] text-rose-400">
                                {actualSize(row.item as AuraxFile)} — doesn&apos;t fit here
                              </span>
                            )}
                          </span>

                          <span className="w-20 text-right text-[11px] opacity-75 shrink-0">
                            {isFolder
                              ? `${(row.item as AuraxFolder).fileCount} files`
                              : formatSize((row.item as AuraxFile).size)}
                          </span>

                          {!isMobile && (
                            <span className="w-28 text-right text-[11px] opacity-75 shrink-0">
                              {isFolder ? '' : formatDate((row.item as AuraxFile).createdAt)}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Details Side Panel (`renderDetails`) */}
            {(isMobile ? detail !== null : panelOpen) && (
              <div
                className={`${
                  isMobile
                    ? 'w-full border-t'
                    : 'w-[310px] shrink-0 border-l'
                } p-4 ${
                  darkMode
                    ? 'bg-white/[0.03] border-zinc-800'
                    : 'bg-[#fbfcfd] border-zinc-200'
                }`}
              >
                {detail ? (
                  <div className="space-y-3">
                    <div
                      className={`flex ${
                        isMobile ? 'flex-row items-center gap-3' : 'flex-col gap-2'
                      }`}
                    >
                      <img
                        src={detail.url}
                        alt={detail.alt}
                        className={
                          isMobile
                            ? 'w-16 h-16 rounded-lg object-cover shrink-0'
                            : 'w-full max-h-48 object-contain rounded-xl bg-black/20'
                        }
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold break-words">
                          {detail.name}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          {detail.width} × {detail.height} · {formatSize(detail.size)} ·{' '}
                          {formatDate(detail.createdAt)}
                        </div>
                        {!matchesSize(detail, requiredSize) && requiredSize && (
                          <div className="text-[11px] text-rose-400 font-medium mt-1">
                            This field needs {formatDimensions(requiredSize)} px, so this image
                            can&apos;t be used here.
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Alt text editor */}
                    <div className="space-y-1">
                      <label className="block text-[11px] text-zinc-400">Alt text</label>
                      <input
                        type="text"
                        value={detail.alt}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFiles((prev) =>
                            prev.map((f) => (f.id === detail.id ? { ...f, alt: val } : f))
                          );
                        }}
                        className={`w-full px-2.5 py-1.5 text-xs rounded-lg border ${
                          darkMode
                            ? 'bg-zinc-950 border-zinc-800'
                            : 'bg-white border-zinc-300'
                        }`}
                      />
                      <p className="text-[10px] text-zinc-500">
                        Describes the image for screen readers and search.
                      </p>
                    </div>

                    {/* Rename & Delete / Restore buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setRenameTarget({ kind: 'file', id: detail.id });
                          setRenameValue(detail.name);
                        }}
                        className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1 cursor-pointer ${
                          darkMode ? 'border-zinc-700 hover:bg-zinc-800' : 'border-zinc-300'
                        }`}
                      >
                        <Edit3 className="w-3 h-3" /> Rename
                      </button>

                      {trashed ? (
                        <button
                          type="button"
                          onClick={handleRestoreSelection}
                          className="px-2.5 py-1 rounded-lg text-xs text-blue-400 hover:bg-blue-500/10 flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" /> Restore
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleTrashSelection}
                          className="px-2.5 py-1 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      )}
                    </div>

                    {/* Inline Rename Prompt */}
                    {renameTarget && (
                      <div className="p-2.5 rounded-lg border border-blue-500/40 bg-blue-500/10 space-y-2">
                        <div className="text-[11px] font-semibold">
                          Rename {renameTarget.kind}
                        </div>
                        <input
                          type="text"
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleRename()}
                          className="w-full px-2 py-1 text-xs rounded bg-zinc-950 border border-zinc-800 text-white"
                        />
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setRenameTarget(null)}
                            className="px-2 py-0.5 text-[11px] text-zinc-400 cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={handleRename}
                            style={{ backgroundColor: BLUE }}
                            className="px-2.5 py-0.5 rounded text-[11px] font-semibold text-white cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 text-zinc-500">
                    <ImageIcon className="w-14 h-14 mb-2 opacity-30" />
                    <span className="text-xs">Select a file to see its details</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dialog Footer */}
          <div
            className={`px-4 sm:px-6 py-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
              darkMode ? 'border-zinc-800' : 'border-zinc-200'
            }`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1 text-zinc-400">
                <FolderOpen className="w-3.5 h-3.5" /> {currentFolders.length} folders
              </span>
              <span className="flex items-center gap-1 text-zinc-400">
                <FileText className="w-3.5 h-3.5" /> {currentFiles.length} files
              </span>
              {selected.length > 0 && (
                <span className="font-medium">· {selected.length} selected</span>
              )}
              {misfits.length > 0 && requiredSize && (
                <span className="text-rose-400 font-medium">
                  {misfits.length === selectedFiles.length && misfits.length === 1
                    ? `Needs ${formatDimensions(requiredSize)} px — this image is ${actualSize(
                        misfits[0]
                      )}.`
                    : `${misfits.length} of ${
                        selectedFiles.length
                      } selected aren't ${formatDimensions(
                        requiredSize
                      )} px. Deselect them to insert.`}
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={!selected.length || misfits.length > 0}
              onClick={() => {
                const valid = selectedFiles.filter((f) => matchesSize(f, requiredSize));
                if (!valid.length) return;
                const next = [...pickedFiles];
                valid.forEach((v) => {
                  if (!next.some((n) => n.id === v.id)) next.push(v);
                });
                setPickedFiles(next);
                setActiveMode('picker');
              }}
              style={{ backgroundColor: BLUE }}
              className="px-5 py-2 rounded-lg text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
            >
              Insert
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: MediaPickerField (Multi-image tour gallery with Spotlight cover selector) */}
      {activeMode === 'picker' && (
        <div className="p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold">
                Tour Gallery Images (`MediaPickerField.js`)
              </h3>
              <p className="text-xs text-zinc-400">
                Recommended: {requiredSize ? formatDimensions(requiredSize) : 'Any'} px · Requires
                3–10 photos · Click a tile&apos;s star to set the public Spotlight cover image
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveMode('dialog')}
              style={{ backgroundColor: BLUE }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer"
            >
              + Open MediaGalleryDialog
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {pickedFiles.map((item) => {
              const isSpotlight = spotlightUrl === item.url;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border overflow-hidden relative group ${
                    isSpotlight
                      ? 'border-blue-500 ring-2 ring-blue-500/30'
                      : darkMode
                      ? 'border-zinc-800'
                      : 'border-zinc-200'
                  }`}
                >
                  <div className="aspect-[3/2] bg-zinc-950 relative">
                    <img
                      src={item.url}
                      alt={item.alt}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setSpotlightUrl(item.url)}
                      style={isSpotlight ? { backgroundColor: BLUE } : undefined}
                      className={`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1 cursor-pointer ${
                        isSpotlight
                          ? 'text-white shadow'
                          : 'bg-black/65 text-zinc-200 hover:bg-black/85'
                      }`}
                    >
                      <Star className={`w-3 h-3 ${isSpotlight ? 'fill-white' : ''}`} />
                      <span>{isSpotlight ? 'Spotlight' : 'Set Spotlight'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setPickedFiles((prev) => prev.filter((p) => p.id !== item.id))
                      }
                      className="absolute top-2 right-2 p-1 rounded bg-black/65 text-zinc-300 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-2 flex items-center justify-between text-xs">
                    <span className="truncate font-medium">{item.name}</span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {item.width}×{item.height}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 3: Complete Unabridged Source Code of all 4 Aurax MediaLibrary Files */}
      {activeMode === 'code' && (
        <div className="p-4 bg-zinc-950 text-zinc-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-800">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  'MediaGalleryDialog.js',
                  'MediaPickerField.js',
                  'imageSize.js',
                  'mediaApi.js'
                ] as const
              ).map((fileKey) => (
                <button
                  key={fileKey}
                  type="button"
                  onClick={() => setCodeTab(fileKey)}
                  style={codeTab === fileKey ? { backgroundColor: BLUE } : undefined}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer ${
                    codeTab === fileKey
                      ? 'text-white font-semibold'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {fileKey}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(rawSourceMap[codeTab]);
                setCopiedCode(true);
                setTimeout(() => setCopiedCode(false), 1600);
              }}
              className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              {copiedCode ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedCode ? 'Copied Full File!' : `Copy ${codeTab}`}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-[11px] font-mono text-zinc-300 overflow-auto max-h-[460px] leading-relaxed">
            {rawSourceMap[codeTab]}
          </pre>
        </div>
      )}
    </div>
  );
};
