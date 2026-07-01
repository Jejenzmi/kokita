import Redis from 'ioredis';

let redis: Redis | null = null;
let disabled = false;

function getRedis(): Redis | null {
  if (disabled) return null;
  const url = process.env.REDIS_URL;
  if (!url) { disabled = true; return null; }
  if (redis) return redis;
  redis = new Redis(url, { lazyConnect: true, maxRetriesPerRequest: 1, enableOfflineQueue: false });
  redis.on('error', () => { /* stay silent; cache is best-effort */ });
  redis.connect().catch(() => { disabled = true; });
  return redis;
}

/** Cache-aside helper: returns cached JSON or computes, stores (ttl seconds), returns. */
export async function cached<T>(key: string, ttl: number, compute: () => Promise<T>): Promise<T> {
  const r = getRedis();
  if (!r) return compute();
  try {
    const hit = await r.get(key);
    if (hit) return JSON.parse(hit) as T;
  } catch { /* ignore */ }
  const value = await compute();
  try { await r.set(key, JSON.stringify(value), 'EX', ttl); } catch { /* ignore */ }
  return value;
}

/** Invalidate keys by prefix (best-effort). */
export async function invalidate(prefix: string) {
  const r = getRedis();
  if (!r) return;
  try {
    const keys = await r.keys(`${prefix}*`);
    if (keys.length) await r.del(...keys);
  } catch { /* ignore */ }
}
