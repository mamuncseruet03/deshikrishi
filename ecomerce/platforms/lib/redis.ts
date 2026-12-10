import { createClient } from "redis";

declare global {
  var redisClient: ReturnType<typeof createClient> | undefined;
}

export const redis =
  global.redisClient ?? createClient({ url: process.env.REDIS_URL! });

if (!global.redisClient) {
  redis.on("error", (err) => console.error("Redis error---:", err));
  await redis.connect();
  global.redisClient = redis;
}
