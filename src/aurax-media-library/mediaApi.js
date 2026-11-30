import axiosInstance from "utils/axiosInstance";

/**
 * Media library API.
 *
 * Uses the shared axiosInstance so the JWT interceptor and the 401 redirect
 * behave the same here as everywhere else, and unwraps the { success, data }
 * envelope added by the backend TransformInterceptor.
 */

const unwrap = (response) => {
  const body = response.data;
  if (body && body.success && body.data !== undefined) return body.data;
  return body;
};

export const browseMedia = async ({
  folderId = null,
  search = "",
  type = "all",
  sort = "-createdAt",
  page = 1,
  limit = 40,
  trashed = false,
} = {}) => {
  const response = await axiosInstance.get("/media/browse", {
    params: { folderId, search, type, sort, page, limit, trashed },
  });
  return unwrap(response);
};

export const createFolder = async (name, parentId = null) => {
  const response = await axiosInstance.post("/media/folders", { name, parentId });
  return unwrap(response);
};

export const renameFolder = async (id, name) => {
  const response = await axiosInstance.patch(`/media/folders/${id}`, { name });
  return unwrap(response);
};

export const deleteFolder = (id) => axiosInstance.delete(`/media/folders/${id}`);

export const uploadMedia = async (files, folderId = null, onProgress) => {
  const form = new FormData();
  Array.from(files).forEach((file) => form.append("files", file));

  const response = await axiosInstance.post("/media/upload", form, {
    params: { folderId },
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        onProgress(Math.round((event.loaded * 100) / event.total));
      }
    },
  });
  return unwrap(response);
};

export const moveFiles = async (ids, folderId = null) => {
  const response = await axiosInstance.patch("/media/files/move", { ids, folderId });
  return unwrap(response);
};

export const updateFile = async (id, payload) => {
  const response = await axiosInstance.patch(`/media/files/${id}`, payload);
  return unwrap(response);
};

export const deleteFile = (id) => axiosInstance.delete(`/media/files/${id}`);
export const restoreFile = (id) => axiosInstance.patch(`/media/files/${id}/restore`);
