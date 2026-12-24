/**
 * Small in-memory limits. Each server instance counts for itself, so this
 * slows abuse rather than promising an exact total. The hard ceiling on cost
 * is a Gemini key from a Google project with billing switched off.
 */
type Hit = { n: number; until: number };
const store = new Map<string, Hit>();

function take(key: string, max: number, ms: number) {
  const now = Date.now();
  if (store.size > 5000) for (const [k, v] of store) if (v.until < now) store.delete(k);
  const h = store.get(key);
  if (!h || h.until < now) { store.set(key, { n: 1, until: now + ms }); return true; }
  if (h.n >= max) return false;
  h.n += 1;
  return true;
}

const MIN = 60_000;
const DAY = 24 * 60 * MIN;

export function allow(req: Request, name: string, max = { burst: 6, day: 25, all: 200 }) {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return (
    take(`${name}:b:${ip}`, max.burst, 5 * MIN) &&
    take(`${name}:d:${ip}`, max.day, DAY) &&
    take(`${name}:all`, max.all, DAY)
  );
}

/** Browsers send this header themselves; other sites' pages can't fake it. */
export const sameSite = (req: Request) => (req.headers.get("sec-fetch-site") ?? "") === "same-origin";
