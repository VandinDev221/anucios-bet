import { Redis } from '@upstash/redis';

const AD_SLOTS_KEY = 'ad_slots';

function getRedis() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    throw new Error('Redis não configurado. Adicione Upstash Redis na Vercel.');
  }
  return Redis.fromEnv();
}

export async function getAdSlots() {
  const redis = getRedis();
  const slots = await redis.get(AD_SLOTS_KEY);
  return Array.isArray(slots) ? slots : [];
}

export async function saveAdSlots(slots) {
  const redis = getRedis();
  await redis.set(AD_SLOTS_KEY, slots);
}
