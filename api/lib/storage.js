import { Redis } from '@upstash/redis';

const AD_SLOTS_KEY = 'ad_slots';

export function isStorageConfigured() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return Boolean(url && token);
}

function getRedis() {
  if (!isStorageConfigured()) {
    return null;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  return new Redis({ url, token });
}

export async function getAdSlots() {
  const redis = getRedis();
  if (!redis) return [];

  const slots = await redis.get(AD_SLOTS_KEY);
  return Array.isArray(slots) ? slots : [];
}

export async function saveAdSlots(slots) {
  const redis = getRedis();
  if (!redis) {
    throw new Error('STORAGE_NOT_CONFIGURED');
  }

  await redis.set(AD_SLOTS_KEY, slots);
}
