export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function getStoredUser() {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export function saveSession(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// ---- Client талын жижиг кеш (Дасгал 6) ----
// Ижил GET хүсэлтийг TTL дотор дахин илгээхгүй, зэрэг ирсэн хүсэлтийг нэгтгэнэ.
const cache = new Map();
const CACHE_TTL_MS = 30_000;

export function clearApiCache() {
  cache.clear();
}

export function apiFetchCached(path, ttl = CACHE_TTL_MS) {
  const key = `${getToken() || ""}:${path}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttl) return hit.promise;

  const promise = apiFetch(path).catch(e => {
    cache.delete(key); // алдааг кешлэхгүй
    throw e;
  });
  cache.set(key, { at: Date.now(), promise });
  return promise;
}

export async function apiFetch(path, options = {}) {
  const token = getToken();
  // POST/PUT/PATCH/DELETE хийсний дараа кеш хуучирна
  if (options.method && options.method !== "GET") clearApiCache();

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  let data = null;
  if (response.status !== 204) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new ApiError(401, "Нэвтрэлт дууссан эсвэл буруу байна. Дахин нэвтэрнэ үү.");
    }
    if (response.status === 403) {
      throw new ApiError(403, "Танд энэ үйлдлийг хийх эрх байхгүй (403).");
    }
    throw new ApiError(response.status, data?.message || "Алдаа гарлаа");
  }

  return data;
}
