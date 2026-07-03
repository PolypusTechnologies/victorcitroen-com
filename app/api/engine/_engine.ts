/* ===== Server-side Scrapper Engine proxy helpers =====
   Keeps ENGINE_TOKEN off the client. The engine requires the
   x-engine-token header only when ENGINE_TOKEN is configured. */

export const ENGINE_URL =
  process.env.ENGINE_URL || "https://scrapper-engine-ruddy.vercel.app";

export function engineHeaders(extra?: Record<string, string>): HeadersInit {
  const h: Record<string, string> = { ...extra };
  const token = process.env.ENGINE_TOKEN;
  if (token) h["x-engine-token"] = token;
  return h;
}

/** Forward an upstream engine response as JSON, preserving status.
    Handles unreachable engine and non-JSON bodies gracefully. */
export async function forwardEngine(
  path: string,
  init: RequestInit
): Promise<Response> {
  const target = `${ENGINE_URL}${path}`;
  let upstream: Response;
  try {
    upstream = await fetch(target, init);
  } catch {
    return Response.json(
      {
        error:
          "Scrapper Engine is unreachable. Confirm ENGINE_URL is set and the engine is online.",
        engine: ENGINE_URL,
      },
      { status: 502 }
    );
  }

  const text = await upstream.text();
  let data: unknown;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    // Non-JSON (often an auth/HTML error page) — surface a clear message.
    return Response.json(
      {
        error: upstream.ok
          ? "Engine returned a non-JSON response."
          : `Engine error (${upstream.status}). If this persists, the ENGINE_TOKEN may be missing or invalid.`,
        status: upstream.status,
      },
      { status: upstream.ok ? 502 : upstream.status }
    );
  }

  return Response.json(data, { status: upstream.status });
}
