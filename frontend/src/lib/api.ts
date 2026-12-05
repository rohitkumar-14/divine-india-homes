import { DEFAULT_SITE_BUNDLE } from "./defaultContent";
import type { SiteBundle } from "./types";

const SERVER_BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:5000";

export async function getSiteBundle(): Promise<SiteBundle> {
  try {
    const res = await fetch(`${SERVER_BACKEND_URL}/api/public/site-bundle`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return DEFAULT_SITE_BUNDLE;
    }
    const data = (await res.json()) as Partial<SiteBundle>;
    return {
      siteContent: {
        ...DEFAULT_SITE_BUNDLE.siteContent,
        ...(data.siteContent || {}),
      },
      services: Array.isArray(data.services) && data.services.length > 0 ? data.services : DEFAULT_SITE_BUNDLE.services,
      projects: Array.isArray(data.projects) && data.projects.length > 0 ? data.projects : DEFAULT_SITE_BUNDLE.projects,
      team: Array.isArray(data.team) && data.team.length > 0 ? data.team : DEFAULT_SITE_BUNDLE.team,
      testimonials:
        Array.isArray(data.testimonials) && data.testimonials.length > 0
          ? data.testimonials
          : DEFAULT_SITE_BUNDLE.testimonials,
      galleryShots:
        Array.isArray(data.galleryShots) && data.galleryShots.length > 0
          ? data.galleryShots
          : DEFAULT_SITE_BUNDLE.galleryShots,
    };
  } catch {
    return DEFAULT_SITE_BUNDLE;
  }
}

export async function clientApiFetch<T = unknown>(
  path: string,
  init: RequestInit = {},
  retryOnUnauthorized = true
): Promise<T> {
  const headers = new Headers(init.headers || {});
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  headers.set("X-Requested-With", "XMLHttpRequest");

  const res = await fetch(path, {
    ...init,
    headers,
    credentials: "include",
  });

  if (res.status === 401 && retryOnUnauthorized && !path.includes("/api/auth/login") && !path.includes("/api/auth/refresh")) {
    const refreshRes = await fetch("/api/auth/refresh", {
      method: "POST",
      headers: { "X-Requested-With": "XMLHttpRequest" },
      credentials: "include",
    });

    if (refreshRes.ok) {
      return clientApiFetch<T>(path, init, false);
    }
  }

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload?.error || payload?.details?.[0]?.message || `Request failed (${res.status})`);
  }

  return payload as T;
}
