// Create By https://t.me/TechMethod | @TribhujBhai
export const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, HEAD, OPTIONS",
  "access-control-allow-headers": "*",
  "access-control-expose-headers": "Content-Length, Content-Type, Content-Disposition",
  "access-control-max-age": "86400",
};

export const DEVELOPER = {
  name: "Tech Method",
  telegram: "https://t.me/TechMethod",
  username: "@TribhujBhai",
};

export function json(data: unknown, status = 200): Response {
  let body: unknown = data;
  if (data && typeof data === "object" && !Array.isArray(data)) {
    const { developer: _ignored, ...rest } = data as Record<string, unknown>;
    body = { ...rest, developer: DEVELOPER };
  }
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...CORS_HEADERS },
  });
}
export function ok(data: unknown): Response {
  return json({ ok: true, data });
}
export function fail(message: string, status = 400, detail?: unknown): Response {
  return json({ ok: false, error: { message, status, ...(detail !== undefined ? { detail } : {}) } }, status);
}
export function humanCount(n: number): string {
  if (!Number.isFinite(n) || n < 0) return "0";
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(n);
}
