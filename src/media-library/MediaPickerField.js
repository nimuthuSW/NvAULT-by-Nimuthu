import { useState, useEffect } from "react";
import PropTypes from "prop-types";

import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDSnackbar from "components/MDSnackbar";
import MDButton from "components/MDButton";

import { useMaterialUIController } from "context";
import { getImageUrl } from "utils/imageHelper";

import MediaGalleryDialog from "./MediaGalleryDialog";
import { formatDimensions, parseSize } from "./imageSize";

/**
 * Replaces the dashed "Upload Hero Image" / "Tap or click to select tour images"
 * boxes: clicking opens the media gallery instead of the OS file picker.
 * Uploading still happens, just from inside the gallery.
 *
 * Value contract: reads and emits image **URL strings** (`string` for single,
 * `string[]` for multiple), because tours, events, hotels, vehicles and spaces
 * all store `heroImage` / `galleryImages` as URLs and existing rows hold
 * `/uploads/...` paths. Pass `returns="object"` for the full media file
 * (id, alt, dimensions) if a caller ever needs it.
 */
function MediaPickerField({
  label = null,
  hint = null,
  value = null,
  onChange,
  multiple = false,
  height = 220,
  disabled = false,
  returns = "url",
  accept = "image",
  onRemoveRequest = null,
  requiredSize = null,
  spotlight = "",
  onSpotlightChange = null,
  minItems = null,
  maxItems = null,
}) {
  const [open, setOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [failedImages, setFailedImages] = useState({});
  const size = parseSize(requiredSize);
  // The required size is the hint, so what staff read and what is enforced
  // can't drift apart; any extra hint (e.g. a file-size limit) follows it.
  const limitHint = minItems && maxItems ? `Requires ${minItems}–${maxItems} photos` : null;
  const hintText = [size && `Recommended: ${formatDimensions(size)} px`, limitHint, hint]
    .filter(Boolean)
    .join(" · ");
  const [controller] = useMaterialUIController();
  const { darkMode } = controller;
  // Says why picked images weren't added (already in the gallery, or over
  // its limit); they used to be dropped without a word.
  const [notice, setNotice] = useState(null);

    // Clear failed images whenever value changes
  useEffect(() => {
    setFailedImages({});
  }, [value]);

  // Accept either plain URL strings (what the forms hold) or media file objects.
  const normalise = (item) => {
    if (typeof item === "string") {
      return { id: item, url: item, name: item };
    }
    const resolvedUrl = item?.url || item?.file_path || item?.path || item?.thumbnailUrl || item?.originalUrl || "";
    return {
      ...item,
      id: item?.id ?? resolvedUrl,
      url: resolvedUrl,
      name: item?.name ?? resolvedUrl,
    };
  };

  const raw = multiple ? value ?? [] : value ? [value] : [];
  const items = raw.filter(Boolean).map(normalise);

  const emit = (nextItems) => {
    const payload =
      returns === "url"
        ? nextItems.map((item) => {
            if (typeof item === "string") return item;
            return item?.url || item?.file_path || item?.path || item?.thumbnailUrl || item?.originalUrl || "";
          })
        : nextItems;
    onChange(multiple ? payload : payload[0] ?? (returns === "url" ? "" : null));
  };

  // The spotlight is a gallery-only idea: one ticked image stands for the
  // record on listing cards and opens its public page.
  const spotlightPicker = Boolean(multiple && onSpotlightChange);
  const url = (item) => item?.url || item?.file_path || item?.path || item?.thumbnailUrl || item?.originalUrl || "";
  // Nothing ticked yet: the first image is what the record would show, so it
  // is drawn as the spotlight rather than leaving staff with no answer.
  const spotlightUrl = items.some((item) => url(item) === spotlight)
    ? spotlight
    : url(items[0] ?? {});

  // Callers that confirm before clearing (e.g. the tour hero image) pass
  // onRemoveRequest and clear the value themselves once confirmed.
  const remove = (id) => {
    if (onRemoveRequest) {
      onRemoveRequest(id);
      return;
    }
    const kept = items.filter((item) => item.id !== id);
    // Removing the ticked image hands the spotlight to whatever is left.
    if (spotlightPicker && items.find((item) => item.id === id && url(item) === spotlightUrl)) {
      onSpotlightChange(url(kept[0] ?? {}));
    }
    emit(kept);
  };

  const openPicker = () => {
    if (!disabled) setOpen(true);
  };

  const keyboardOpen = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  };

  // Narrow callers (the SEO panel is only ~220px) need the contents to stay
  // inside the dashed border, so pad, centre and let long hints wrap.
  const compact = height < 180;

  const dashedBox = {
    border: `2px dashed ${darkMode ? "#3d85cc" : "#1b74ff"}`,
    borderRadius: "12px",
    backgroundColor: darkMode ? "rgba(255,255,255,0.05)" : "#f8f9fa",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: 0.5,
    px: 1.5,
    py: 1,
    overflow: "hidden",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "background-color 0.2s, border-color 0.2s",
    "&:hover": {
      backgroundColor: disabled ? undefined : darkMode ? "rgba(255,255,255,0.1)" : "#e3f2fd",
    },
    "&:focus-visible": { outline: "2px solid", outlineColor: "info.main" },
  };

  return (
    <MDBox display="flex" flexDirection="column">
      {label && (
        <MDTypography variant="subtitle2" fontWeight="bold" mb={1}>
          {label}
        </MDTypography>
      )}

      {items.length === 0 ? (
        <MDBox
          onClick={openPicker}
          role="button"
          tabIndex={disabled ? -1 : 0}
          onKeyDown={keyboardOpen}
          sx={{ ...dashedBox, width: "100%", height }}
        >
          <Icon
            sx={{
              fontSize: `${compact ? 24 : 36}px !important`,
              color: darkMode ? "#fff" : "#1b74ff",
            }}
          >
            photo_library
          </Icon>
          <MDTypography
            variant="button"
            fontWeight="medium"
            sx={{
              color: darkMode ? "#ffffff !important" : "inherit",
              maxWidth: "100%",
              lineHeight: 1.3,
            }}
          >
            Select an image from the Media Library
          </MDTypography>

          <MDBox display="flex" flexWrap="wrap" justifyContent="center" gap={1} mt={0.5} onClick={(e) => e.stopPropagation()}>
            <Button
              size="small"
              variant="contained"
              onClick={openPicker}
              disabled={disabled}
              startIcon={<Icon fontSize="small" sx={{ color: "#fff" }}>photo_library</Icon>}
              sx={{
                textTransform: "none",
                fontSize: "0.75rem",
                px: 2,
                py: 0.6,
                backgroundColor: "rgb(27, 116, 255)",
                color: "#fff",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(27, 116, 255, 0.3)",
                "&:hover": { backgroundColor: "#1558c0" },
              }}
            >
              Choose from Media Library
            </Button>
          </MDBox>

          {hintText && (
            <MDTypography
              variant="caption"
              sx={{
                color: darkMode ? "#ffffff !important" : "inherit",
                maxWidth: "100%",
                lineHeight: 1.3,
                mt: 0.5,
              }}
            >
              {hintText}
            </MDTypography>
          )}
        </MDBox>
      ) : (
        <MDBox display="flex" flexWrap="wrap" gap={2}>
          {items.map((item) => (
            <MDBox
              key={item.id}
              position="relative"
              sx={{
                borderRadius: "12px",
                overflow: "hidden",
                width: multiple ? 210 : "100%",
                height: multiple ? 140 : height,
                border: `1px solid ${darkMode ? "#3a3a5c" : "#ddd"}`,
                "&:hover .media-overlay": { opacity: disabled ? 0 : 1 },
              }}
            >
              {failedImages[item.id] ? (
                <MDBox
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: darkMode ? "rgba(255,255,255,0.04)" : "#f8fafc",
                    color: darkMode ? "#94a3b8" : "#64748b",
                    p: 2,
                    textAlign: "center",
                  }}
                >
                  <Icon sx={{ fontSize: "36px !important", mb: 0.5, color: "#94a3b8" }}>broken_image</Icon>
                  <MDTypography variant="caption" fontWeight="bold" sx={{ color: darkMode ? "#e2e8f0" : "#475569" }}>
                    Image File Not Found
                  </MDTypography>
                  <MDTypography variant="caption" sx={{ fontSize: "0.68rem", color: darkMode ? "#94a3b8" : "#64748b", opacity: 0.8, mt: 0.2 }}>
                    This file does not exist on the server disk
                  </MDTypography>
                </MDBox>
              ) : (
                <MDBox
                  component="img"
                  src={getImageUrl(item.url ?? item.thumbnailUrl)}
                  alt={item.alt || (typeof label === "string" ? label : "Selected image")}
                  onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                  sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              )}

              {!disabled && (
                <>
                  {/* Click the image itself to swap it out, matching the old
                      "Replace Image" behaviour of the upload box. */}
                  <MDBox
                    className="media-overlay"
                    onClick={openPicker}
                    role="button"
                    tabIndex={0}
                    onKeyDown={keyboardOpen}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(0,0,0,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0,
                      transition: "0.3s",
                      cursor: "pointer",
                    }}
                  >
                    <MDTypography color="white" variant="button" fontWeight="medium">
                      {multiple ? "Replace" : "Replace Image"}
                    </MDTypography>
                  </MDBox>

                  {spotlightPicker && (
                    <Tooltip
                      title={
                        url(item) === spotlightUrl
                          ? "Spotlight image: shown on cards and opens this page"
                          : "Make this the spotlight image"
                      }
                    >
                      <IconButton
                        size="small"
                        aria-label="Spotlight image"
                        aria-pressed={url(item) === spotlightUrl}
                        onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          onSpotlightChange(url(item));
                        }}
                        sx={{
                          position: "absolute",
                          top: 8,
                          left: 8,
                          backgroundColor: url(item) === spotlightUrl ? "#1976d2" : "#fff",
                          "&:hover": {
                            backgroundColor:
                              url(item) === spotlightUrl ? "#1565c0" : "#e3f2fd",
                          },
                        }}
                      >
                        <Icon
                          fontSize="small"
                          sx={{ color: url(item) === spotlightUrl ? "#fff" : "#9e9e9e" }}
                        >
                          {url(item) === spotlightUrl ? "check_circle" : "radio_button_unchecked"}
                        </Icon>
                      </IconButton>
                    </Tooltip>
                  )}

                  <Tooltip title="Remove Image">
                    <IconButton
                      size="medium"
                      aria-label="Remove Image"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        // A caller with onRemoveRequest asks its own question
                        // (e.g. the tour's "Remove Banner Image"); asking here
                        // as well put two confirmations in a row.
                        if (onRemoveRequest) onRemoveRequest(item.id);
                        else setConfirmDeleteId(item.id);
                      }}
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        width: 36,
                        height: 36,
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                        zIndex: 10,
                        "&:hover": {
                          backgroundColor: "#ffebee",
                          transform: "scale(1.08)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Icon color="error" sx={{ fontSize: "20px !important", fontWeight: "bold" }}>
                        delete
                      </Icon>
                    </IconButton>
                  </Tooltip>
                </>
              )}
            </MDBox>
          ))}

          {multiple && !disabled && (!maxItems || items.length < maxItems) && (
            <MDBox
              onClick={openPicker}
              role="button"
              tabIndex={0}
              onKeyDown={keyboardOpen}
              sx={{ ...dashedBox, width: 140, height: 140 }}
            >
              <Icon sx={{ color: darkMode ? "#fff" : "#1b74ff" }}>add</Icon>
              <MDTypography
                variant="caption"
                sx={{ color: darkMode ? "#ffffff !important" : "inherit" }}
              >
                Add more
              </MDTypography>
            </MDBox>
          )}
        </MDBox>
      )}

      {multiple && items.length > 0 && (
        <MDBox display="flex" justifyContent="space-between" alignItems="center" mt={2} gap={1} flexWrap="wrap">
          {spotlightPicker && (
            <MDTypography variant="caption" color={darkMode ? "white" : "text"}>
              Tick the spotlight image — it goes on listing cards and shows first on the page.
            </MDTypography>
          )}
          <MDBox display="flex" alignItems="center" gap={1} ml="auto">
            <MDTypography
              variant="caption"
              color={
                (minItems && items.length < minItems) || (maxItems && items.length > maxItems)
                  ? "error"
                  : (darkMode ? "white" : "text")
              }
              sx={{ fontWeight: "medium", whiteSpace: "nowrap" }}
            >
              {items.length} photo{items.length !== 1 ? "s" : ""} selected
              {minItems && maxItems ? ` (Min ${minItems}, Max ${maxItems})` : ""}
            </MDTypography>
            {minItems && items.length < minItems && (
              <MDTypography variant="caption" color="error" sx={{ fontWeight: 600 }}>
                • Minimum {minItems} required
              </MDTypography>
            )}
            {maxItems && items.length >= maxItems && (
              <MDTypography variant="caption" color="warning" sx={{ fontWeight: 600 }}>
                • Maximum limit reached
              </MDTypography>
            )}
          </MDBox>
        </MDBox>
      )}

      <MediaGalleryDialog
        open={open}
        onClose={() => setOpen(false)}
        multiple={multiple}
        accept={accept}
        requiredSize={size}
        onInsert={(picked) => {
          if (!picked) return;
          setFailedImages({});
          if (multiple) {
            const existing = new Set(items.map((item) => item.url));
            const newItems = picked.filter((file) => !existing.has(file.url));
            const duplicates = picked.length - newItems.length;
            let combined = [...items, ...newItems];
            let overLimit = 0;
            if (maxItems && combined.length > maxItems) {
              overLimit = combined.length - maxItems;
              combined = combined.slice(0, maxItems);
            }
            emit(combined);

            const plural = (n, one, many) => (n === 1 ? one : many);
            const reasons = [];
            if (duplicates > 0) {
              reasons.push(
                picked.length === 1
                  ? "This image is already in the gallery, so it wasn't added again."
                  : `${duplicates} ${plural(duplicates, "image was", "images were")} not added because ${plural(duplicates, "it is", "they are")} already in the gallery.`
              );
            }
            if (overLimit > 0) {
              reasons.push(
                `${overLimit} ${plural(overLimit, "image was", "images were")} not added: the gallery holds at most ${maxItems}.`
              );
            }
            if (reasons.length > 0) {
              setNotice({
                title: duplicates > 0 ? "Already in the gallery" : "Gallery is full",
                content: reasons.join(" "),
              });
            }
          } else {
            emit([picked]);
          }
        }}
      />

      <MDSnackbar
        color="warning"
        icon="info"
        title={notice?.title || ""}
        content={notice?.content || ""}
        dateTime=""
        open={Boolean(notice)}
        onClose={() => setNotice(null)}
        close={() => setNotice(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      />

      <Dialog
        open={Boolean(confirmDeleteId)}
        onClose={() => setConfirmDeleteId(null)}
        PaperProps={{
          sx: {
            backgroundColor: darkMode ? "#202940" : "#ffffff",
            color: darkMode ? "#ffffff" : "#344767",
            borderRadius: "12px",
            p: 1,
          },
        }}
      >
        <DialogTitle sx={{ color: darkMode ? "#ffffff" : "#344767" }}>
          Confirm Deletion
        </DialogTitle>
        <DialogContent>
          <MDTypography variant="body2" color={darkMode ? "white" : "text"}>
            Are you sure you want to delete this image?
          </MDTypography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <MDButton
            variant="outlined"
            color="secondary"
            size="small"
            onClick={() => setConfirmDeleteId(null)}
          >
            Cancel
          </MDButton>
          <MDButton
            variant="gradient"
            color="error"
            size="small"
            onClick={() => {
              if (confirmDeleteId) {
                remove(confirmDeleteId);
                setConfirmDeleteId(null);
              }
            }}
          >
            Delete
          </MDButton>
        </DialogActions>
      </Dialog>
    </MDBox>
  );
}

MediaPickerField.propTypes = {
  label: PropTypes.string,
  hint: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.object, PropTypes.array]),
  onChange: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
  height: PropTypes.number,
  disabled: PropTypes.bool,
  returns: PropTypes.oneOf(["url", "object"]),
  accept: PropTypes.oneOf(["image", "video", "document", "all"]),
  onRemoveRequest: PropTypes.func,
  // Exact pixel size, e.g. "800 x 800". Other sizes can't be uploaded or picked.
  requiredSize: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({ width: PropTypes.number, height: PropTypes.number }),
  ]),
  // URL of the ticked gallery image. Pass onSpotlightChange to show the ticks.
  spotlight: PropTypes.string,
  onSpotlightChange: PropTypes.func,
  minItems: PropTypes.number,
  maxItems: PropTypes.number,
};

export default MediaPickerField;
