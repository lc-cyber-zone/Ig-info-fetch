// Create By https://t.me/TechMethod | @TribhujBhai
import app from "../src/index";

export default async function handler(req: any, res: any): Promise<void> {
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "localhost");
  const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0];
  const url = new URL(req.url || "/", `${proto}://${host}`);
  const routedPath = url.searchParams.get("__path");
  if (routedPath) {
    url.pathname = routedPath.startsWith("/") ? routedPath : `/${routedPath}`;
    url.searchParams.delete("__path");
  }

  const method = String(req.method || "GET").toUpperCase();
  let body: string | undefined;
  if (method !== "GET" && method !== "HEAD") {
    if (req.body !== undefined && req.body !== null && req.body !== "") {
      body = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    } else {
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      const raw = Buffer.concat(chunks).toString("utf8");
      if (raw) body = raw;
    }
  }

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers || {})) {
    if (value === undefined) continue;
    headers.set(key, Array.isArray(value) ? value.join(", ") : String(value));
  }
  headers.delete("host");
  headers.delete("content-length");

  const request = new Request(url.toString(), { method, headers, body });
  const response = await app.fetch(request, { SESSIONID: process.env.SESSIONID });

  res.statusCode = response.status;
  response.headers.forEach((value, key) => res.setHeader(key, value));
  if (method === "HEAD") {
    res.end();
    return;
  }
  res.end(Buffer.from(await response.arrayBuffer()));
}
