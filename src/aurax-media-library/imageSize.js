// Exact pixel sizes for image fields. A field declares e.g. "800 x 800" and the
// media gallery refuses to upload or insert images of any other size.

/**
 * Gallery images, and the pictures that play their part: the galleries of
 * tours, events, hotels, vehicles, spaces and destinations, the Gallery
 * section, tour day-by-day images and a blog's spotlight image. 3:2, at twice
 * the 600 x 400 they once were, so they stay sharp shown large.
 */
export const GALLERY_IMAGE_SIZE = "1200 x 800";

/**
 * "1920 x 600", "800×800" or { width, height } → { width, height }; else null.
 */
export const parseSize = (value) => {
  if (!value) return null;
  if (typeof value === "object") {
    return value.width && value.height ? { width: value.width, height: value.height } : null;
  }
  const match = String(value).match(/(\d+)\s*[x×]\s*(\d+)/i);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
};

export const formatDimensions = ({ width, height }) => `${width} × ${height}`;

/**
 * Whether a media library file meets the field's size. Files with no recorded
 * dimensions fail, since there is no way to tell.
 */
export const matchesSize = (file, size) =>
  !size || (Number(file?.width) === size.width && Number(file?.height) === size.height);

/**
 * A local file's pixel size, read in the browser before it is uploaded.
 * Resolves to null if the file isn't a readable image.
 */
export const readImageSize = (file) =>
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
