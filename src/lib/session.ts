import type { SubmitPayload } from "./types";

const RESULT_KEY = "tcs-audit-result";
const SOURCE_KEY = "tcs-audit-src";

/** Clamp the ?src= value to something safe to store and report on. */
export function sanitizeSource(raw: string | null | undefined): string {
  const cleaned = (raw ?? "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  return cleaned || "direct";
}

export function saveSource(src: string): void {
  try {
    sessionStorage.setItem(SOURCE_KEY, sanitizeSource(src));
  } catch {
    /* private mode, ignore */
  }
}

export function loadSource(): string {
  try {
    return sanitizeSource(sessionStorage.getItem(SOURCE_KEY));
  } catch {
    return "direct";
  }
}

export function saveResultSession(payload: SubmitPayload): void {
  try {
    sessionStorage.setItem(RESULT_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

export function loadResultSession(): SubmitPayload | null {
  try {
    const raw = sessionStorage.getItem(RESULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SubmitPayload;
    if (!parsed || typeof parsed !== "object" || !parsed.answers || !parsed.lead) return null;
    return parsed;
  } catch {
    return null;
  }
}
