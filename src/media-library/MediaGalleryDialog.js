import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import Divider from "@mui/material/Divider";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";

import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDTypography from "components/MDTypography";

import { useMaterialUIController } from "context";
import { getImageUrl } from "utils/imageHelper";

import { formatDimensions, matchesSize, readImageSize } from "./imageSize";

import {
  browseMedia,
  createFolder,
  deleteFile,
  deleteFolder,
  moveFiles,
  renameFolder,
  restoreFile,
  updateFile,
  uploadMedia,
} from "api/mediaApi";
import { LOADER_COLOR } from "components/PageLoader";

const BLUE = "#1b74ff";

const TYPE_OPTIONS = [
  { value: "all", label: "Everything", icon: "all_inclusive" },
  { value: "image", label: "Images", icon: "image" },
  { value: "video", label: "Videos", icon: "movie" },
  { value: "document", label: "Documents", icon: "description" },
];

const SCOPE_OPTIONS = [
  { value: "media", label: "All media", icon: "public" },
  { value: "trash", label: "Recycle bin", icon: "delete_outline" },
];

const SORT_OPTIONS = [
  { value: "name", label: "Name (A-Z)" },
  { value: "-name", label: "Name (Z-A)" },
  { value: "-createdAt", label: "Newest first" },
  { value: "createdAt", label: "Oldest first" },
  { value: "-size", label: "Largest first" },
  { value: "size", label: "Smallest first" },
];

const formatSize = (bytes) => {
  if (!bytes) return "—";
  const units = ["B", "KB", "MB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
};

const formatDate = (value) => {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch (err) {
    return "—";
  }
};

function MediaGalleryDialog({
  open,
  onClose,
  onInsert,
  multiple = false,
  accept = "image",
  requiredSize = null,
}) {
  const [controller] = useMaterialUIController();
  const { darkMode } = controller;
  // Below 768px the side-by-side details panel leaves no room for the grid, so
  // the dialog switches to a stacked, tighter layout.
  const isMobile = useMediaQuery(useTheme().breakpoints.down("md"));

  const [folderId, setFolderId] = useState(null);
  const [data, setData] = useState({ breadcrumbs: [], folders: [], files: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState(accept);
  const [scope, setScope] = useState("media");
  const [sort, setSort] = useState("-createdAt");

  const [selected, setSelected] = useState([]);
  const [view, setView] = useState("grid");
  const [panelOpen, setPanelOpen] = useState(true);

  const [uploadProgress, setUploadProgress] = useState(null);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState("");

  // Drag-and-drop: which file ids are in flight, and which folder is hovered.
  const [dragIds, setDragIds] = useState([]);
  const [dragOverFolder, setDragOverFolder] = useState(null);

  const [typeAnchor, setTypeAnchor] = useState(null);
  const [scopeAnchor, setScopeAnchor] = useState(null);
  const [sortAnchor, setSortAnchor] = useState(null);
  const [actionsAnchor, setActionsAnchor] = useState(null);

  // List view is a tree, as in VS Code's Explorer: folders open in place.
  // `expanded` holds the open folders, `children` what each one holds once
  // loaded, and `focusedRow` the row the arrow keys move from.
  const [expanded, setExpanded] = useState({});
  const [children, setChildren] = useState({});
  const [focusedRow, setFocusedRow] = useState(null);

  const fileInputRef = useRef(null);
  const folderIdRef = useRef(folderId);
  folderIdRef.current = folderId;

  const trashed = scope === "trash";

  // Palette tuned to sit correctly on both the light and dark dashboard themes.
  const tileBg = darkMode ? "rgba(255,255,255,0.06)" : "#f5f6f8";
  const tileHoverBg = darkMode ? "rgba(255,255,255,0.12)" : "#eceff3";
  const borderColor = darkMode ? "rgba(255,255,255,0.12)" : "#e6e9ee";
  const panelBg = darkMode ? "rgba(255,255,255,0.03)" : "#fbfcfd";

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await browseMedia({ folderId, search, sort, type, trashed });
      setData(result);
    } catch (err) {
      setError("Couldn't load the media library. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [folderId, search, sort, type, trashed]);

  // One folder's contents for the tree. Folders hold more than the 40 the
  // main view loads, so a folder opened in the tree shows all of it.
  const loadChildren = useCallback(
    async (id) => {
      setChildren((current) => ({ ...current, [id]: { ...current[id], loading: true } }));
      try {
        const result = await browseMedia({ folderId: id, sort, type, trashed, limit: 200 });
        setChildren((current) => ({
          ...current,
          [id]: { folders: result.folders, files: result.files, loading: false },
        }));
      } catch (err) {
        setChildren((current) => ({ ...current, [id]: { folders: [], files: [], loading: false, failed: true } }));
      }
    },
    [sort, type, trashed]
  );

  const toggleFolder = (id) => {
    if (expanded[id]) {
      setExpanded(({ [id]: _closed, ...rest }) => rest);
      return;
    }
    setExpanded((current) => ({ ...current, [id]: true }));
    if (!children[id]) loadChildren(id);
  };

  // A different folder, filter or search starts the tree closed.
  useEffect(() => {
    setExpanded({});
    setChildren({});
    setFocusedRow(null);
  }, [folderId, search, sort, type, trashed]);

  // After any reload (an upload, a move, a rename) the open folders reload too.
  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;
  useEffect(() => {
    Object.keys(expandedRef.current).forEach((id) => loadChildren(Number(id)));
  }, [data, loadChildren]);

  // Debounce only the search box; every other change reloads immediately.
  useEffect(() => {
    const timer = setTimeout(() => setSearch(searchInput), 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (open) load();
  }, [open, load]);

  useEffect(() => {
    if (!open) {
      setSelected([]);
      setSearchInput("");
      setSearch("");
      setCreatingFolder(false);
      setRenameTarget(null);
      setError(null);
    }
  }, [open]);

  // Every file on screen, in the folder and inside folders opened in the tree.
  const knownFiles = useMemo(() => {
    const byId = new Map(data.files.map((file) => [file.id, file]));
    Object.values(children).forEach((node) => (node.files ?? []).forEach((file) => byId.set(file.id, file)));
    return [...byId.values()];
  }, [data.files, children]);

  const selectedFiles = useMemo(
    () => knownFiles.filter((file) => selected.includes(file.id)),
    [knownFiles, selected]
  );

  const detail = selectedFiles[selectedFiles.length - 1];

  // Selected files that don't meet the field's required size.
  const misfits = requiredSize
    ? selectedFiles.filter((file) => !matchesSize(file, requiredSize))
    : [];

  const toggleSelect = (file) => {
    setSelected((current) => {
      if (current.includes(file.id)) return current.filter((id) => id !== file.id);
      return multiple ? [...current, file.id] : [file.id];
    });
  };

  const openFolder = (id) => {
    setSelected([]);
    setFolderId(id);
  };

  const handleUpload = async (event) => {
    const input = event.target;
    let files = Array.from(input.files ?? []);
    if (!files.length) return;
    setError(null);

    // Opened from a field with a fixed size: measure each image in the browser
    // and upload only those that fit, so wrong sizes never reach the library.
    let rejection = null;
    if (requiredSize) {
      const measured = await Promise.all(
        files.map(async (file) => ({ file, size: await readImageSize(file) }))
      );
      const rejected = measured.filter(({ size }) => !matchesSize(size, requiredSize));
      files = measured.filter(({ size }) => matchesSize(size, requiredSize)).map(({ file }) => file);

      if (rejected.length) {
        const list = rejected
          .map(({ file, size }) => `${file.name} (${size ? formatDimensions(size) : "unreadable"})`)
          .join(", ");
        rejection = `Not uploaded — images here must be exactly ${formatDimensions(
          requiredSize
        )} px: ${list}.`;
        setError(rejection);
      }
      if (!files.length) {
        input.value = "";
        return;
      }
    }

    setUploadProgress(0);
    try {
      const uploaded = await uploadMedia(files, folderId, setUploadProgress);
      await load();
      // load() clears errors; keep telling them which files were refused.
      if (rejection) setError(rejection);
      setSelected(multiple ? uploaded.map((file) => file.id) : [uploaded[0].id]);
    } catch (err) {
      setError(err.response?.data?.message ?? "Upload failed.");
    } finally {
      setUploadProgress(null);
      input.value = "";
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;
    try {
      await createFolder(newFolderName.trim(), folderId);
      setNewFolderName("");
      setCreatingFolder(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? "Couldn't create the folder.");
    }
  };

  const handleRename = async () => {
    if (!renameValue.trim() || !renameTarget) return;
    try {
      if (renameTarget.kind === "folder") {
        await renameFolder(renameTarget.id, renameValue.trim());
      } else {
        await updateFile(renameTarget.id, { name: renameValue.trim() });
      }
      setRenameTarget(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message ?? "Couldn't rename that item.");
    }
  };

  const handleTrashSelection = async () => {
    setActionsAnchor(null);
    try {
      await Promise.all(selectedFiles.map((file) => deleteFile(file.id)));
      setSelected([]);
      await load();
    } catch (err) {
      setError("Couldn't move the selection to the recycle bin.");
    }
  };

  const handleRestoreSelection = async () => {
    setActionsAnchor(null);
    try {
      await Promise.all(selectedFiles.map((file) => restoreFile(file.id)));
      setSelected([]);
      await load();
    } catch (err) {
      setError("Couldn't restore the selection.");
    }
  };

  const handleDeleteFolder = async (id) => {
    try {
      await deleteFolder(id);
      await load();
    } catch (err) {
      setError("Couldn't move that folder to the recycle bin.");
    }
  };

  const handleAltChange = async (file, alt) => {
    if ((file.alt ?? "") === alt) return;
    await updateFile(file.id, { alt });
    const withAlt = (item) => (item.id === file.id ? { ...item, alt } : item);
    setData((current) => ({ ...current, files: current.files.map(withAlt) }));
    setChildren((current) =>
      Object.fromEntries(
        Object.entries(current).map(([id, node]) => [id, { ...node, files: (node.files ?? []).map(withAlt) }])
      )
    );
  };

  // Dragging a selected file carries the whole selection; dragging an
  // unselected one carries just that file.
  const handleDragStart = (event, file) => {
    const ids = selected.includes(file.id) ? selected : [file.id];
    setDragIds(ids);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(ids.join(",")));
  };

  const handleDragEnd = () => {
    setDragIds([]);
    setDragOverFolder(null);
  };

  const handleDropOnFolder = async (event, folderId) => {
    event.preventDefault();
    setDragOverFolder(null);
    const ids = dragIds.length ? dragIds : [];
    setDragIds([]);
    // Dropping into the folder the files already live in is a no-op.
    if (!ids.length || folderId === folderIdRef.current) return;
    try {
      await moveFiles(ids, folderId);
      setSelected([]);
      await load();
    } catch (err) {
      setError("Couldn't move the selection into that folder.");
    }
  };

  const handleInsert = () => {
    if (misfits.length) return;
    onInsert(multiple ? selectedFiles : selectedFiles[0] ?? null);
    onClose();
  };

  const toolbarButtonSx = {
    textTransform: "none",
    borderRadius: "8px",
    boxShadow: "none",
    minHeight: isMobile ? 34 : 42,
    px: isMobile ? 1.25 : 2,
    ...(isMobile && {
      fontSize: "0.75rem",
      "& .MuiIcon-root": { fontSize: "18px !important" },
      "& .MuiButton-startIcon": { mr: 0.5 },
      "& .MuiButton-endIcon": { ml: 0.25 },
    }),
  };

  // Square icon-only toolbar buttons (new folder, refresh).
  const iconButtonSx = { ...toolbarButtonSx, px: isMobile ? 0.75 : 1.5, minWidth: isMobile ? 36 : 48 };

  const currentType = TYPE_OPTIONS.find((option) => option.value === type) ?? TYPE_OPTIONS[0];
  const currentScope = SCOPE_OPTIONS.find((option) => option.value === scope) ?? SCOPE_OPTIONS[0];

  const renderFolderTile = (folder) => (
    <Box
      key={`folder-${folder.id}`}
      onDragOver={(event) => {
        if (!dragIds.length) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        setDragOverFolder(folder.id);
      }}
      onDragLeave={() => setDragOverFolder((id) => (id === folder.id ? null : id))}
      onDrop={(event) => handleDropOnFolder(event, folder.id)}
      sx={{
        position: "relative",
        borderRadius: "10px",
        bgcolor: dragOverFolder === folder.id ? (darkMode ? "rgba(27,116,255,0.28)" : "#dbe9ff") : tileBg,
        outline: dragOverFolder === folder.id ? `2px dashed ${BLUE}` : "none",
        outlineOffset: "-2px",
        cursor: "pointer",
        aspectRatio: "3 / 2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        transition: "background-color .15s",
        "&:hover": { bgcolor: tileHoverBg },
        "&:hover .tile-actions": { opacity: 1 },
      }}
      onDoubleClick={() => openFolder(folder.id)}
      onClick={() => openFolder(folder.id)}
    >
      <Icon
        sx={{
          fontSize: isMobile ? "40px !important" : "56px !important",
          color: darkMode ? "#c9d3e0" : "#5b6b80",
        }}
      >
        folder_open
      </Icon>
      <MDTypography variant="button" fontWeight="regular" sx={{ px: 1 }} noWrap>
        {folder.name}
      </MDTypography>

      <Box
        className="tile-actions"
        sx={{ position: "absolute", top: 4, right: 4, opacity: 0, transition: "opacity .15s" }}
      >
        <Tooltip title="Rename folder">
          <IconButton
            size="small"
            onClick={(event) => {
              event.stopPropagation();
              setRenameTarget({ kind: "folder", id: folder.id });
              setRenameValue(folder.name);
            }}
          >
            <Icon fontSize="small">drive_file_rename_outline</Icon>
          </IconButton>
        </Tooltip>
        <Tooltip title="Move folder to recycle bin">
          <IconButton
            size="small"
            onClick={(event) => {
              event.stopPropagation();
              handleDeleteFolder(folder.id);
            }}
          >
            <Icon fontSize="small" color="error">
              delete_outline
            </Icon>
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );

  const actualSize = (file) =>
    file.width && file.height ? `${formatDimensions(file)} px` : "size unknown";

  const renderFileTile = (file) => {
    const isSelected = selected.includes(file.id);
    const isImage = (file.mimeType ?? "").startsWith("image/");
    const fits = matchesSize(file, requiredSize);
    return (
      <Box
        key={`file-${file.id}`}
        onClick={() => toggleSelect(file)}
        draggable={!trashed}
        onDragStart={(event) => handleDragStart(event, file)}
        onDragEnd={handleDragEnd}
        sx={{
          position: "relative",
          borderRadius: "10px",
          overflow: "hidden",
          bgcolor: tileBg,
          // Wrong-sized images stay visible (they can still be renamed or
          // deleted) but are faded so the ones that fit stand out.
          opacity: dragIds.includes(file.id) ? 0.4 : fits ? 1 : 0.55,
          cursor: trashed ? "pointer" : "grab",
          aspectRatio: "3 / 2",
          display: "flex",
          flexDirection: "column",
          outline: isSelected ? `2px solid ${BLUE}` : "none",
          outlineOffset: "-2px",
          "&:hover": { bgcolor: tileHoverBg },
        }}
      >
        <Box sx={{ flexGrow: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {isImage ? (
            <Box
              component="img"
              src={getImageUrl(file.thumbnailUrl ?? file.url)}
              alt={file.alt ?? file.name}
              loading="lazy"
              sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <Icon sx={{ fontSize: "48px !important", color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              insert_drive_file
            </Icon>
          )}
        </Box>

        <Box sx={{ px: 1, py: 0.75, bgcolor: darkMode ? "rgba(0,0,0,0.25)" : "#fff" }}>
          <MDTypography variant="caption" noWrap display="block">
            {file.name}
          </MDTypography>
        </Box>

        {!fits && (
          <Box
            sx={{
              position: "absolute",
              top: 6,
              left: 6,
              px: 0.5,
              py: 0.125,
              borderRadius: "4px",
              bgcolor: "rgba(211,47,47,0.92)",
              color: "#fff",
              fontSize: "0.55rem",
              fontWeight: 600,
              lineHeight: 1.3,
              whiteSpace: "nowrap",
            }}
          >
            {actualSize(file)}
          </Box>
        )}

        {isSelected && (
          <Box
            sx={{
              position: "absolute",
              top: 6,
              right: 6,
              width: 22,
              height: 22,
              borderRadius: "50%",
              bgcolor: BLUE,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon sx={{ color: "#fff", fontSize: "16px !important" }}>check</Icon>
          </Box>
        )}
      </Box>
    );
  };

  // VS Code's file icon colours, by kind of file.
  const fileIcon = (file) => {
    const mime = file.mimeType ?? "";
    if (mime.startsWith("image/")) return { name: "image", color: "#a074c4" };
    if (mime.startsWith("video/")) return { name: "movie", color: "#e37933" };
    if (mime === "application/pdf") return { name: "picture_as_pdf", color: "#e5534b" };
    return { name: "description", color: "#519aba" };
  };

  // The tree flattened into the rows on screen, each with its depth.
  const treeRows = useMemo(() => {
    const rows = [];
    const walk = (folders, files, depth) => {
      folders.forEach((folder) => {
        rows.push({ key: `folder-${folder.id}`, kind: "folder", item: folder, depth });
        if (!expanded[folder.id]) return;
        const node = children[folder.id];
        if (!node || node.loading) {
          rows.push({ key: `loading-${folder.id}`, kind: "note", text: "Loading…", depth: depth + 1 });
        } else if (node.failed) {
          rows.push({ key: `failed-${folder.id}`, kind: "note", text: "Couldn't open this folder.", depth: depth + 1 });
        } else if (!node.folders.length && !node.files.length) {
          rows.push({ key: `empty-${folder.id}`, kind: "note", text: "Empty", depth: depth + 1 });
        } else {
          walk(node.folders, node.files, depth + 1);
        }
      });
      files.forEach((file) => rows.push({ key: `file-${file.id}`, kind: "file", item: file, depth }));
    };
    walk(data.folders, data.files, 0);
    return rows;
  }, [data.folders, data.files, expanded, children]);

  const focusableRows = treeRows.filter((row) => row.kind !== "note");
  const treeRef = useRef(null);

  const focusRow = (key) => {
    setFocusedRow(key);
    treeRef.current?.querySelector(`[data-row="${key}"]`)?.focus();
  };

  // The arrow keys as in VS Code: up and down move, right opens a folder (or
  // steps into it), left closes it; Enter or Space opens a folder or picks a file.
  const handleTreeKeyDown = (event) => {
    // The row with focus; the remembered one can lag a moment behind it.
    const current = event.target.closest?.("[data-row]")?.dataset.row ?? focusedRow;
    const index = focusableRows.findIndex((row) => row.key === current);
    const row = focusableRows[index];
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = focusableRows[Math.max(0, Math.min(focusableRows.length - 1, index + (event.key === "ArrowDown" ? 1 : -1)))];
      if (next) focusRow(next.key);
      return;
    }
    if (!row) return;
    if (event.key === "ArrowRight" && row.kind === "folder") {
      event.preventDefault();
      if (!expanded[row.item.id]) toggleFolder(row.item.id);
      else if (focusableRows[index + 1]?.depth > row.depth) focusRow(focusableRows[index + 1].key);
    } else if (event.key === "ArrowLeft" && row.kind === "folder" && expanded[row.item.id]) {
      event.preventDefault();
      toggleFolder(row.item.id);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (row.kind === "folder") toggleFolder(row.item.id);
      else toggleSelect(row.item);
    }
  };

  const INDENT = 16;
  const guideColor = darkMode ? "rgba(255,255,255,0.12)" : "#dfe3e8";

  const renderTreeRow = (row) => {
    const pad = 8 + row.depth * INDENT;
    // A faint line for each level the row sits inside, as VS Code draws.
    const guides = Array.from({ length: row.depth }, (_, level) => (
      <Box
        key={level}
        sx={{ position: "absolute", top: 0, bottom: 0, left: 8 + level * INDENT + 7, width: "1px", bgcolor: guideColor }}
      />
    ));

    if (row.kind === "note") {
      return (
        <Box key={row.key} sx={{ position: "relative", height: 26, display: "flex", alignItems: "center", pl: `${pad + 22}px` }}>
          {guides}
          <MDTypography variant="caption" color="text" sx={{ fontStyle: "italic" }}>
            {row.text}
          </MDTypography>
        </Box>
      );
    }

    const isFolder = row.kind === "folder";
    const { item } = row;
    const isOpen = isFolder && Boolean(expanded[item.id]);
    const isSelected = !isFolder && selected.includes(item.id);
    const fits = isFolder || matchesSize(item, requiredSize);
    const icon = isFolder ? { name: isOpen ? "folder_open" : "folder", color: "#dcb67a" } : fileIcon(item);

    return (
      <Box
        key={row.key}
        data-row={row.key}
        role="treeitem"
        aria-level={row.depth + 1}
        aria-expanded={isFolder ? isOpen : undefined}
        aria-selected={isFolder ? undefined : isSelected}
        tabIndex={row.key === (focusedRow ?? focusableRows[0]?.key) ? 0 : -1}
        onFocus={() => setFocusedRow(row.key)}
        onClick={() => {
          setFocusedRow(row.key);
          if (isFolder) toggleFolder(item.id);
          else toggleSelect(item);
        }}
        // Double-clicking a folder opens it as the current folder.
        onDoubleClick={isFolder ? () => openFolder(item.id) : undefined}
        draggable={!isFolder && !trashed}
        onDragStart={isFolder ? undefined : (event) => handleDragStart(event, item)}
        onDragEnd={isFolder ? undefined : handleDragEnd}
        onDragOver={
          isFolder
            ? (event) => {
                if (!dragIds.length) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setDragOverFolder(item.id);
              }
            : undefined
        }
        onDragLeave={isFolder ? () => setDragOverFolder((id) => (id === item.id ? null : id)) : undefined}
        onDrop={isFolder ? (event) => handleDropOnFolder(event, item.id) : undefined}
        sx={{
          position: "relative",
          height: 26,
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          pl: `${pad}px`,
          pr: 1.5,
          cursor: "pointer",
          userSelect: "none",
          outline: "none",
          opacity: !isFolder && dragIds.includes(item.id) ? 0.4 : fits ? 1 : 0.55,
          bgcolor:
            isFolder && dragOverFolder === item.id
              ? (darkMode ? "rgba(27,116,255,0.28)" : "#dbe9ff")
              : isSelected
              ? (darkMode ? "rgba(27,116,255,0.24)" : "#e4edfb")
              : "transparent",
          "&:hover": { bgcolor: isSelected ? undefined : tileBg },
          "&:focus-visible": { boxShadow: `inset 0 0 0 1px ${BLUE}` },
        }}
      >
        {guides}
        <Box sx={{ width: 16, display: "flex", justifyContent: "center", flexShrink: 0 }}>
          {isFolder && (
            <Icon sx={{ fontSize: "18px !important", color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              {isOpen ? "expand_more" : "chevron_right"}
            </Icon>
          )}
        </Box>
        <Icon sx={{ fontSize: "18px !important", color: icon.color, flexShrink: 0 }}>{icon.name}</Icon>
        <MDTypography variant="button" fontWeight="regular" noWrap sx={{ flexGrow: 1, minWidth: 0, fontSize: "0.8125rem" }}>
          {item.name}
          {!fits && (
            <MDTypography component="span" variant="caption" color="error" sx={{ ml: 1 }}>
              {actualSize(item)} — doesn&apos;t fit here
            </MDTypography>
          )}
        </MDTypography>
        <MDTypography variant="caption" color="text" sx={{ width: isMobile ? 64 : 80, flexShrink: 0, textAlign: "right", opacity: 0.8 }}>
          {isFolder ? `${item.fileCount} ${item.fileCount === 1 ? "file" : "files"}` : formatSize(item.size)}
        </MDTypography>
        {!isMobile && (
          <MDTypography variant="caption" color="text" sx={{ width: 110, flexShrink: 0, textAlign: "right", opacity: 0.8 }}>
            {isFolder ? "" : formatDate(item.createdAt)}
          </MDTypography>
        )}
      </Box>
    );
  };

  const renderTree = () => (
    <MDBox sx={{ border: `1px solid ${borderColor}`, borderRadius: "8px", overflow: "hidden" }}>
      <MDBox
        display="flex"
        alignItems="center"
        // The same spacing as the rows, so each heading sits over its column.
        sx={{ height: 28, pl: "30px", pr: 1.5, gap: 0.75, bgcolor: panelBg, borderBottom: `1px solid ${borderColor}` }}
      >
        {[["Name", { flexGrow: 1 }], ["Size", { width: isMobile ? 64 : 80, textAlign: "right" }], ...(isMobile ? [] : [["Added", { width: 110, textAlign: "right" }]])].map(
          ([label, sx]) => (
            <MDTypography
              key={label}
              variant="caption"
              fontWeight="bold"
              color="text"
              sx={{ ...sx, flexShrink: 0, textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "0.6875rem", ml: label === "Name" ? 3 : 0 }}
            >
              {label}
            </MDTypography>
          )
        )}
      </MDBox>
      <MDBox ref={treeRef} role="tree" aria-multiselectable={Boolean(multiple)} onKeyDown={handleTreeKeyDown} py={0.5}>
        {treeRows.map(renderTreeRow)}
      </MDBox>
    </MDBox>
  );

  // On mobile a small thumbnail sits beside the name and size, so the alt text
  // and actions stay on screen instead of below a full-width preview.
  const renderDetails = () => (
    <>
      <MDBox
        display="flex"
        flexDirection={isMobile ? "row" : "column"}
        alignItems={isMobile ? "center" : "stretch"}
        gap={isMobile ? 1.5 : 0}
        mb={isMobile ? 1.5 : 2}
      >
        <Box
          component="img"
          src={getImageUrl(detail.url)}
          alt={detail.alt ?? detail.name}
          sx={
            isMobile
              ? {
                  width: 72,
                  height: 72,
                  flexShrink: 0,
                  objectFit: "cover",
                  borderRadius: "8px",
                  bgcolor: tileBg,
                  display: "block",
                }
              : {
                  width: "100%",
                  // Keeps a tall portrait image from pushing the details out of view.
                  maxHeight: 260,
                  objectFit: "contain",
                  borderRadius: "10px",
                  mb: 2,
                  bgcolor: tileBg,
                  display: "block",
                }
          }
        />
        <MDBox minWidth={0}>
          <MDTypography
            variant="button"
            fontWeight="medium"
            display="block"
            sx={{ wordBreak: "break-word" }}
          >
            {detail.name}
          </MDTypography>
          <MDTypography variant="caption" color="text" display="block">
            {detail.width && detail.height ? `${detail.width} × ${detail.height} · ` : ""}
            {formatSize(detail.size)} · {formatDate(detail.createdAt)}
          </MDTypography>
          {!matchesSize(detail, requiredSize) && (
            <MDTypography variant="caption" color="error" fontWeight="medium" display="block" mt={0.5}>
              This field needs {formatDimensions(requiredSize)} px, so this image can&apos;t be used
              here.
            </MDTypography>
          )}
        </MDBox>
      </MDBox>

      <TextField
        key={detail.id}
        size="small"
        fullWidth
        label="Alt text"
        defaultValue={detail.alt ?? ""}
        onBlur={(event) => handleAltChange(detail, event.target.value)}
        helperText="Describes the image for screen readers and search."
      />

      <MDBox display="flex" gap={1} mt={1.5}>
        <MDButton
          size="small"
          variant="outlined"
          color="secondary"
          sx={{ borderColor }}
          onClick={() => {
            setRenameTarget({ kind: "file", id: detail.id });
            setRenameValue(detail.name);
          }}
          startIcon={<Icon>drive_file_rename_outline</Icon>}
        >
          Rename
        </MDButton>
        {trashed ? (
          <MDButton
            size="small"
            variant="text"
            color="info"
            onClick={handleRestoreSelection}
            startIcon={<Icon>restore_from_trash</Icon>}
          >
            Restore
          </MDButton>
        ) : (
          <MDButton
            size="small"
            variant="text"
            color="error"
            onClick={handleTrashSelection}
            startIcon={<Icon>delete_outline</Icon>}
          >
            Delete
          </MDButton>
        )}
      </MDBox>
    </>
  );

  const isEmpty = !loading && !data.folders.length && !data.files.length;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: isMobile
          ? {
              borderRadius: "12px",
              m: 1,
              width: "calc(100% - 16px)",
              maxWidth: "calc(100% - 16px)",
              height: "92vh",
              maxHeight: "92vh",
            }
          : { borderRadius: "14px", height: "88vh", maxHeight: "88vh" },
      }}
    >
      {/* Header */}
      <MDBox
        px={isMobile ? 2 : 3}
        py={isMobile ? 1 : 2}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        flexShrink={0}
      >
        <MDTypography variant={isMobile ? "h6" : "h5"} fontWeight="bold">
          Media gallery
        </MDTypography>
        <IconButton
          onClick={onClose}
          aria-label="Close media gallery"
          sx={{ color: darkMode ? "#fff" : "inherit" }}
        >
          <Icon>close</Icon>
        </IconButton>
      </MDBox>
      <Divider sx={{ m: 0 }} />

      {/* Toolbar */}
      <MDBox px={isMobile ? 2 : 3} pt={isMobile ? 1.5 : 2.5} flexShrink={0}>
        <MDBox
          display="flex"
          flexWrap="wrap"
          alignItems="center"
          gap={isMobile ? 1 : 1.5}
          mb={isMobile ? 1.5 : 2}
        >
          <MDButton
            variant="contained"
            color="info"
            sx={toolbarButtonSx}
            disabled={uploadProgress !== null || trashed}
            onClick={() => fileInputRef.current?.click()}
            startIcon={<Icon>file_upload</Icon>}
          >
            {uploadProgress !== null ? `Uploading ${uploadProgress}%` : "Upload"}
          </MDButton>

          <Tooltip title="New folder">
            <span>
              <MDButton
                variant="contained"
                color="info"
                sx={iconButtonSx}
                disabled={trashed}
                onClick={() => setCreatingFolder((value) => !value)}
              >
                <Icon>create_new_folder</Icon>
              </MDButton>
            </span>
          </Tooltip>

          <Tooltip title="Refresh">
            <span>
              <MDButton
                variant="contained"
                color="info"
                sx={iconButtonSx}
                disabled={loading}
                onClick={load}
              >
                <Icon>refresh</Icon>
              </MDButton>
            </span>
          </Tooltip>

          <MDButton
            variant="contained"
            color="info"
            sx={toolbarButtonSx}
            onClick={(event) => setTypeAnchor(event.currentTarget)}
            startIcon={isMobile ? undefined : <Icon>filter_alt</Icon>}
            endIcon={<Icon>expand_more</Icon>}
          >
            ( {currentType.label} )
          </MDButton>

          <MDButton
            variant="contained"
            color="info"
            sx={toolbarButtonSx}
            onClick={(event) => setScopeAnchor(event.currentTarget)}
            startIcon={isMobile ? undefined : <Icon>visibility</Icon>}
            endIcon={<Icon>expand_more</Icon>}
          >
            ( {currentScope.label} )
          </MDButton>
        </MDBox>

        {/* Search */}
        <MDBox display="flex" alignItems="stretch" mb={isMobile ? 1.5 : 2} sx={{ maxWidth: 380 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search in current folder"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
                height: isMobile ? 36 : 42,
              },
            }}
          />
          <MDButton
            variant="outlined"
            color="secondary"
            onClick={() => setSearch(searchInput)}
            sx={{
              minWidth: isMobile ? 40 : 52,
              px: 0,
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
              borderColor,
            }}
          >
            <Icon>search</Icon>
          </MDButton>
        </MDBox>

        {requiredSize && (
          <MDBox
            display="flex"
            alignItems="center"
            gap={0.75}
            mb={isMobile ? 1.5 : 2}
            px={1.25}
            py={0.75}
            sx={{ borderRadius: "8px", bgcolor: darkMode ? "rgba(27,116,255,0.15)" : "#eaf2ff" }}
          >
            <Icon fontSize="small" sx={{ color: BLUE, flexShrink: 0 }}>
              straighten
            </Icon>
            <MDTypography variant="caption" fontWeight="medium">
              This field needs images of exactly {formatDimensions(requiredSize)} px. Other sizes
              can&apos;t be uploaded or inserted here.
            </MDTypography>
          </MDBox>
        )}

        {creatingFolder && (
          <MDBox display="flex" gap={1} mb={2}>
            <TextField
              size="small"
              autoFocus
              placeholder="Folder name"
              value={newFolderName}
              onChange={(event) => setNewFolderName(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && handleCreateFolder()}
            />
            <MDButton variant="gradient" color="info" onClick={handleCreateFolder}>
              Create
            </MDButton>
            <MDButton variant="text" color="dark" onClick={() => setCreatingFolder(false)}>
              Cancel
            </MDButton>
          </MDBox>
        )}

        <input
          ref={fileInputRef}
          type="file"
          hidden
          multiple
          accept="image/*"
          onChange={handleUpload}
        />
      </MDBox>

      <Divider sx={{ m: 0 }} />

      {/* Breadcrumb + view controls */}
      <MDBox
        px={isMobile ? 2 : 3}
        py={isMobile ? 1 : 1.5}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1}
        flexShrink={0}
      >
        <MDBox display="flex" alignItems="center" gap={0.5} flexWrap="wrap">
          <Icon sx={{ color: BLUE, mr: 0.5 }}>photo_library</Icon>
          {data.breadcrumbs.map((crumb, index) => {
            const isLast = index === data.breadcrumbs.length - 1;
            return (
              <MDBox
                key={crumb.id ?? "root"}
                display="flex"
                alignItems="center"
                gap={0.5}
                onDragOver={(event) => {
                  if (!dragIds.length || isLast) return;
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                }}
                onDrop={(event) => !isLast && handleDropOnFolder(event, crumb.id)}
                sx={{
                  px: !isLast && dragIds.length ? 0.5 : 0,
                  borderRadius: "4px",
                  bgcolor: !isLast && dragIds.length ? (darkMode ? "rgba(255,255,255,0.06)" : "#f0f4fa") : "transparent",
                }}
              >
                {index > 0 && (
                  <MDTypography variant="button" color="text">
                    /
                  </MDTypography>
                )}
                <MDTypography
                  variant="button"
                  fontWeight={isLast ? "medium" : "regular"}
                  sx={{
                    color: isLast ? undefined : BLUE,
                    cursor: isLast ? "default" : "pointer",
                  }}
                  onClick={() => !isLast && openFolder(crumb.id)}
                >
                  {crumb.name}
                </MDTypography>
              </MDBox>
            );
          })}
        </MDBox>

        <MDBox display="flex" alignItems="center" gap={1} flexWrap="wrap">
          <MDButton
            variant="outlined"
            color="secondary"
            sx={{ ...toolbarButtonSx, borderColor }}
            onClick={(event) => setSortAnchor(event.currentTarget)}
            startIcon={<Icon>sort_by_alpha</Icon>}
            endIcon={<Icon>expand_more</Icon>}
          >
            Sort
          </MDButton>

          <MDButton
            variant="outlined"
            color="secondary"
            sx={{ ...toolbarButtonSx, borderColor }}
            disabled={!selected.length}
            onClick={(event) => setActionsAnchor(event.currentTarget)}
            startIcon={<Icon>touch_app</Icon>}
          >
            Actions
          </MDButton>

          <MDBox display="flex" sx={{ border: `1px solid ${borderColor}`, borderRadius: "8px" }}>
            <Tooltip title="Grid view">
              <IconButton
                size={isMobile ? "small" : "medium"}
                onClick={() => setView("grid")}
                sx={{ borderRadius: "8px", color: view === "grid" ? BLUE : (darkMode ? "#fff" : "inherit") }}
              >
                <Icon>grid_view</Icon>
              </IconButton>
            </Tooltip>
            <Tooltip title="List view">
              <IconButton
                size={isMobile ? "small" : "medium"}
                onClick={() => setView("list")}
                sx={{ borderRadius: "8px", color: view === "list" ? BLUE : (darkMode ? "#fff" : "inherit") }}
              >
                <Icon>view_list</Icon>
              </IconButton>
            </Tooltip>
          </MDBox>

          {/* On mobile the details show below the grid whenever a file is selected. */}
          {!isMobile && (
            <Tooltip title={panelOpen ? "Hide details panel" : "Show details panel"}>
              <IconButton
                onClick={() => setPanelOpen((value) => !value)}
                sx={{ border: `1px solid ${borderColor}`, borderRadius: "8px", color: darkMode ? "#fff" : "inherit" }}
              >
                <Icon>{panelOpen ? "last_page" : "first_page"}</Icon>
              </IconButton>
            </Tooltip>
          )}
        </MDBox>
      </MDBox>

      <Divider sx={{ m: 0 }} />
      {uploadProgress !== null && <LinearProgress variant="determinate" value={uploadProgress} />}

      {/* Body */}
      <MDBox
        display="flex"
        flexDirection={isMobile ? "column" : "row"}
        flexGrow={1}
        minHeight={0}
      >
        <MDBox flexGrow={1} minHeight={0} sx={{ overflowY: "auto" }} p={isMobile ? 1.5 : 3}>
          {error && (
            <MDTypography variant="button" color="error" display="block" mb={2}>
              {error}
            </MDTypography>
          )}

          {loading ? (
            <MDBox display="flex" justifyContent="center" py={10}>
              <CircularProgress sx={{ color: LOADER_COLOR }} />
            </MDBox>
          ) : isEmpty ? (
            <MDBox textAlign="center" py={10}>
              <Icon sx={{ fontSize: "64px !important", color: darkMode ? "#5b6b80" : "#c3cbd6" }}>
                photo_library
              </Icon>
              <MDTypography variant="button" color="text" display="block" mt={1}>
                {trashed
                  ? "The recycle bin is empty."
                  : "This folder is empty. Upload an image to get started."}
              </MDTypography>
            </MDBox>
          ) : view === "grid" ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: `repeat(auto-fill, minmax(${isMobile ? 96 : 150}px, 1fr))`,
                gap: isMobile ? 1 : 2,
              }}
            >
              {data.folders.map(renderFolderTile)}
              {data.files.map(renderFileTile)}
            </Box>
          ) : (
            renderTree()
          )}
        </MDBox>

        {/* Details: a strip below the grid on mobile, a side panel otherwise */}
        {isMobile
          ? detail && (
              <MDBox
                sx={{
                  flexShrink: 0,
                  maxHeight: "50%",
                  overflowY: "auto",
                  borderTop: `1px solid ${borderColor}`,
                  bgcolor: panelBg,
                }}
                px={2}
                py={1.5}
              >
                {renderDetails()}
              </MDBox>
            )
          : panelOpen && (
              <MDBox
                sx={{
                  width: 330,
                  flexShrink: 0,
                  borderLeft: `1px solid ${borderColor}`,
                  bgcolor: panelBg,
                  overflowY: "auto",
                }}
                p={2.5}
              >
                {detail ? (
                  renderDetails()
                ) : (
                  <MDBox
                    height="100%"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    flexDirection="column"
                  >
                    <Icon sx={{ fontSize: "96px !important", color: darkMode ? "#4a5768" : "#ccd3dc" }}>
                      image
                    </Icon>
                    <MDTypography variant="caption" color="text" mt={1}>
                      Select a file to see its details
                    </MDTypography>
                  </MDBox>
                )}
              </MDBox>
            )}
      </MDBox>

      <Divider sx={{ m: 0 }} />

      {/* Footer */}
      <MDBox
        px={isMobile ? 2 : 3}
        py={isMobile ? 1.25 : 2}
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap={1}
        flexShrink={0}
      >
        <MDBox display="flex" alignItems="center" flexWrap="wrap" columnGap={isMobile ? 1 : 2}>
          <MDBox display="flex" alignItems="center" gap={0.5}>
            <Icon fontSize="small" sx={{ color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              folder_open
            </Icon>
            <MDTypography variant="caption" color="text" sx={{ whiteSpace: "nowrap" }}>
              {data.folders.length} folders
            </MDTypography>
          </MDBox>
          <MDBox display="flex" alignItems="center" gap={0.5}>
            <Icon fontSize="small" sx={{ color: darkMode ? "#c9d3e0" : "#5b6b80" }}>
              insert_drive_file
            </Icon>
            <MDTypography variant="caption" color="text" sx={{ whiteSpace: "nowrap" }}>
              {data.total ?? data.files.length} files
            </MDTypography>
          </MDBox>
          {selected.length > 0 && (
            <MDTypography variant="caption" color="text" sx={{ whiteSpace: "nowrap" }}>
              · {selected.length} selected
            </MDTypography>
          )}
          {misfits.length > 0 && (
            <MDTypography variant="caption" color="error" fontWeight="medium" sx={{ flexBasis: "100%" }}>
              {misfits.length === selectedFiles.length && misfits.length === 1
                ? `Needs ${formatDimensions(requiredSize)} px — this image is ${actualSize(misfits[0])}.`
                : `${misfits.length} of ${selectedFiles.length} selected aren't ${formatDimensions(
                    requiredSize
                  )} px. Deselect them to insert.`}
            </MDTypography>
          )}
        </MDBox>

        <MDButton
          variant="contained"
          color="info"
          sx={{ ...toolbarButtonSx, px: isMobile ? 2.5 : 4, flexShrink: 0 }}
          onClick={handleInsert}
          disabled={!selected.length || misfits.length > 0}
        >
          Insert
        </MDButton>
      </MDBox>

      {/* Dropdowns */}
      <Menu anchorEl={typeAnchor} open={Boolean(typeAnchor)} onClose={() => setTypeAnchor(null)}>
        {TYPE_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === type}
            onClick={() => {
              setType(option.value);
              setTypeAnchor(null);
            }}
          >
            <Icon sx={{ mr: 1 }}>{option.icon}</Icon>
            {option.label}
          </MenuItem>
        ))}
      </Menu>

      <Menu anchorEl={scopeAnchor} open={Boolean(scopeAnchor)} onClose={() => setScopeAnchor(null)}>
        {SCOPE_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === scope}
            onClick={() => {
              setScope(option.value);
              setSelected([]);
              setScopeAnchor(null);
            }}
          >
            <Icon sx={{ mr: 1 }}>{option.icon}</Icon>
            {option.label}
          </MenuItem>
        ))}
      </Menu>

      <Menu anchorEl={sortAnchor} open={Boolean(sortAnchor)} onClose={() => setSortAnchor(null)}>
        {SORT_OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === sort}
            onClick={() => {
              setSort(option.value);
              setSortAnchor(null);
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>

      <Menu
        anchorEl={actionsAnchor}
        open={Boolean(actionsAnchor)}
        onClose={() => setActionsAnchor(null)}
      >
        {selectedFiles.length === 1 && (
          <MenuItem
            onClick={() => {
              setRenameTarget({ kind: "file", id: selectedFiles[0].id });
              setRenameValue(selectedFiles[0].name);
              setActionsAnchor(null);
            }}
          >
            <Icon sx={{ mr: 1 }}>drive_file_rename_outline</Icon>
            Rename
          </MenuItem>
        )}
        {trashed ? (
          <MenuItem onClick={handleRestoreSelection}>
            <Icon sx={{ mr: 1 }}>restore_from_trash</Icon>
            Restore
          </MenuItem>
        ) : (
          <MenuItem onClick={handleTrashSelection}>
            <Icon sx={{ mr: 1 }} color="error">
              delete_outline
            </Icon>
            Move to recycle bin
          </MenuItem>
        )}
      </Menu>

      {/* Rename dialog */}
      <Dialog open={Boolean(renameTarget)} onClose={() => setRenameTarget(null)} maxWidth="xs" fullWidth>
        <MDBox p={3}>
          <MDTypography variant="h6" mb={2}>
            Rename {renameTarget?.kind === "folder" ? "folder" : "file"}
          </MDTypography>
          <TextField
            fullWidth
            autoFocus
            size="small"
            value={renameValue}
            onChange={(event) => setRenameValue(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && handleRename()}
          />
          <MDBox display="flex" justifyContent="flex-end" gap={1} mt={2}>
            <MDButton variant="text" color="dark" onClick={() => setRenameTarget(null)}>
              Cancel
            </MDButton>
            <MDButton variant="gradient" color="info" onClick={handleRename}>
              Save
            </MDButton>
          </MDBox>
        </MDBox>
      </Dialog>
    </Dialog>
  );
}

MediaGalleryDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onInsert: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
  accept: PropTypes.oneOf(["image", "video", "document", "all"]),
  // Exact pixel size the calling field needs; other sizes can't be uploaded or inserted.
  requiredSize: PropTypes.shape({ width: PropTypes.number, height: PropTypes.number }),
};

export default MediaGalleryDialog;
