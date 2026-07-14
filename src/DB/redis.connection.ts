import { createClient } from "redis";
import { REDIS_URI } from "../config/config.service";

export const redisClient = createClient({
  url: REDIS_URI as string,
});

redisClient.on("connect", () => {
  console.log("Redis Connected");
});

redisClient.on("error", (error) => {
  console.error("Redis Error:", error);
});

export const connectRedis = async (): Promise<void> => {
  await redisClient.connect();
};