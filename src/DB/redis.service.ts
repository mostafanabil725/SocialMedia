import { redisClient } from "./redis.connection";
import { TokenTypeEnum } from "../Utils/enums/auth.enums";
import { Types } from "mongoose";

export type RedisValue = string | number | boolean | object;

const memoryStore = new Map<string, { value: string; expiresAt?: number }>();

const getMemoryValue = (key: string): string | null => {
  const entry = memoryStore.get(key);

  if (!entry) return null;

  if (entry.expiresAt && Date.now() > entry.expiresAt) {
    memoryStore.delete(key);
    return null;
  }

  return entry.value;
};

const setMemoryValue = (key: string, value: string, ttl?: number): boolean => {
  if (typeof ttl === "number" && ttl <= 0) {
    memoryStore.delete(key);
    return true;
  }

  const memoryEntry: { value: string; expiresAt?: number } = { value };

  if (typeof ttl === "number") {
    memoryEntry.expiresAt = Date.now() + ttl * 1000;
  }

  memoryStore.set(key, memoryEntry);

  return true;
};

const existsInMemory = (key: string): boolean => Boolean(getMemoryValue(key));

const deleteMemoryValue = (key: string): number => {
  const existed = existsInMemory(key);
  memoryStore.delete(key);
  return existed ? 1 : 0;
};

export const revokeTokenKeyPrefix = ({ userId }: { userId: string | number }) =>
  `revokeToken:${String(userId)}`;

export const revokeAllDevicesKey = ({ userId }: { userId: string | number }) =>
  `${revokeTokenKeyPrefix({ userId })}:all`;

export const revokeTokenKey = ({
  userId,
  jti,
  tokenType,
}: {
  userId: string | number;
  jti: string;
  tokenType?: TokenTypeEnum;
}) => `${revokeTokenKeyPrefix({ userId })}:${tokenType ?? "TOKEN"}:${jti}`;

export const set = async ({
  key,
  value,
  ttl,
}: {
  key: string;
  value: RedisValue;
  ttl?: number;
}): Promise<boolean> => {
  const data = typeof value === "object" ? JSON.stringify(value) : String(value);

  if (redisClient.isOpen) {
    try {
      if (typeof ttl === "number") {
        await redisClient.set(key, data, { EX: ttl });
      } else {
        await redisClient.set(key, data);
      }

      return true;
    } catch (error) {
      console.warn("Redis set operation failed, using in-memory fallback:", error);
    }
  }

  return setMemoryValue(key, data, ttl);
};

export const get = async <T = unknown>({
  key,
  parse = true,
}: {
  key: string;
  parse?: boolean;
}): Promise<T | string | null> => {
  if (redisClient.isOpen) {
    try {
      const data = await redisClient.get(key);

      if (!data) return null;

      if (!parse) return data;

      try {
        return JSON.parse(data) as T;
      } catch {
        return data;
      }
    } catch (error) {
      console.warn("Redis get operation failed, using in-memory fallback:", error);
    }
  }

  const memoryValue = getMemoryValue(key);

  if (!memoryValue) return null;

  if (!parse) return memoryValue;

  try {
    return JSON.parse(memoryValue) as T;
  } catch {
    return memoryValue;
  }
};

export const update = async ({
  key,
  value,
  ttl,
}: {
  key: string;
  value: RedisValue;
  ttl?: number;
}): Promise<boolean | null> => {
  if (redisClient.isOpen) {
    try {
      const exists = await redisClient.exists(key);

      if (!exists) return null;

      const data = typeof value === "object" ? JSON.stringify(value) : String(value);

      if (typeof ttl === "number") {
        await redisClient.set(key, data, { EX: ttl });
      } else {
        await redisClient.set(key, data);
      }

      return true;
    } catch (error) {
      console.warn("Redis update operation failed, using in-memory fallback:", error);
    }
  }

  if (!existsInMemory(key)) return null;

  const data = typeof value === "object" ? JSON.stringify(value) : String(value);
  return setMemoryValue(key, data, ttl);
};

export const del = async ({
  key,
}: {
  key: string | string[];
}): Promise<number> => {
  if (redisClient.isOpen) {
    try {
      return Array.isArray(key) ? redisClient.del(key) : redisClient.del(key);
    } catch (error) {
      console.warn("Redis delete operation failed, using in-memory fallback:", error);
    }
  }

  if (Array.isArray(key)) {
    return key.reduce((deletedCount, itemKey) => deletedCount + deleteMemoryValue(itemKey), 0);
  }

  return deleteMemoryValue(key);
};

export const expire = async ({
  key,
  ttl,
}: {
  key: string;
  ttl: number;
}): Promise<number> => {
  if (redisClient.isOpen) {
    try {
      return redisClient.expire(key, ttl);
    } catch (error) {
      console.warn("Redis expire operation failed, using in-memory fallback:", error);
    }
  }

  const currentValue = getMemoryValue(key);
  if (!currentValue) return 0;

  setMemoryValue(key, currentValue, ttl);
  return 1;
};

export const ttl = async ({
  key,
}: {
  key: string;
}): Promise<number> => {
  if (redisClient.isOpen) {
    try {
      return redisClient.ttl(key);
    } catch (error) {
      console.warn("Redis ttl operation failed, using in-memory fallback:", error);
    }
  }

  const entry = memoryStore.get(key);
  if (!entry) return -2;
  if (entry.expiresAt) {
    const remaining = Math.ceil((entry.expiresAt - Date.now()) / 1000);
    return remaining > 0 ? remaining : -2;
  }

  return -1;
};

export const keys = async ({
  pattern = "*",
}: {
  pattern?: string;
}): Promise<string[]> => {
  if (redisClient.isOpen) {
    try {
      return redisClient.keys(pattern);
    } catch (error) {
      console.warn("Redis keys operation failed, using in-memory fallback:", error);
    }
  }

  return Array.from(memoryStore.keys()).filter((key) => key.includes(pattern.replace(/\*/g, "")));
};

export const revokeToken = async ({
  userId,
  jti,
  ttl,
  tokenType = TokenTypeEnum.ACCESS,
}: {
  userId: string | number;
  jti: string;
  ttl?: number;
  tokenType?: TokenTypeEnum;
}): Promise<boolean> => {
  return set({
    key: revokeTokenKey({ userId, jti, tokenType }),
    value: "1",
    ...(typeof ttl === "number" ? { ttl } : {}),
  });
};

export const revokeAllUserTokens = async ({
  userId,
  ttl,
}: {
  userId: string | number;
  ttl?: number;
}): Promise<boolean> => {
  return set({
    key: revokeAllDevicesKey({ userId }),
    value: "1",
    ...(typeof ttl === "number" ? { ttl } : {}),
  });
};

export const isTokenRevoked = async ({
  userId,
  jti,
  tokenType,
}: {
  userId: string | number;
  jti?: string;
  tokenType?: TokenTypeEnum;
}): Promise<boolean> => {
  if (!jti) return false;

  const tokenRevocation = await get({
    key: revokeTokenKey({ userId, jti, ...(tokenType ? { tokenType } : {}) }),
    parse: false,
  });

  if (tokenRevocation) return true;

  const allDevicesRevocation = await get({
    key: revokeAllDevicesKey({ userId }),
    parse: false,
  });

  return Boolean(allDevicesRevocation);
};

export const FCMKey = (userId: string | Types.ObjectId): string => {
  return `FCM:${String(userId)}`;
};

export const addFCMToken = async ({
  userId,
  token,
}: {
  userId: Types.ObjectId | string;
  token: string;
}): Promise<number> => {
  return redisClient.sAdd(FCMKey(userId), token);
};

export const getFCMTokens = async ({
  userId,
}: {
  userId: string | Types.ObjectId;
}): Promise<string[]> => {
  return redisClient.sMembers(FCMKey(userId));
};

export const removeFCMToken = async ({
  userId,
  token,
}: {
  userId: string | Types.ObjectId;
  token: string;
}): Promise<number> => {
  return redisClient.sRem(FCMKey(userId), token);
};

export const clearFCMTokens = async ({
  userId,
}: {
  userId: string | Types.ObjectId;
}): Promise<number> => {
  return redisClient.del(FCMKey(userId));
};

export const hasFCMToken = async ({
  userId,
  token,
}: {
  userId: string | Types.ObjectId;
  token: string;
}): Promise<boolean> => {
  return Boolean(await redisClient.sIsMember(FCMKey(userId), token));
};