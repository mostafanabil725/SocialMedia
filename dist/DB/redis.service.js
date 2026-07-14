"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasFCMToken = exports.clearFCMTokens = exports.removeFCMToken = exports.getFCMTokens = exports.addFCMToken = exports.FCMKey = exports.isTokenRevoked = exports.revokeAllUserTokens = exports.revokeToken = exports.keys = exports.ttl = exports.expire = exports.del = exports.update = exports.get = exports.set = exports.revokeTokenKey = exports.revokeAllDevicesKey = exports.revokeTokenKeyPrefix = void 0;
const redis_connection_1 = require("./redis.connection");
const auth_enums_1 = require("../Utils/enums/auth.enums");
const memoryStore = new Map();
const getMemoryValue = (key) => {
    const entry = memoryStore.get(key);
    if (!entry)
        return null;
    if (entry.expiresAt && Date.now() > entry.expiresAt) {
        memoryStore.delete(key);
        return null;
    }
    return entry.value;
};
const setMemoryValue = (key, value, ttl) => {
    if (typeof ttl === "number" && ttl <= 0) {
        memoryStore.delete(key);
        return true;
    }
    const memoryEntry = { value };
    if (typeof ttl === "number") {
        memoryEntry.expiresAt = Date.now() + ttl * 1000;
    }
    memoryStore.set(key, memoryEntry);
    return true;
};
const existsInMemory = (key) => Boolean(getMemoryValue(key));
const deleteMemoryValue = (key) => {
    const existed = existsInMemory(key);
    memoryStore.delete(key);
    return existed ? 1 : 0;
};
const revokeTokenKeyPrefix = ({ userId }) => `revokeToken:${String(userId)}`;
exports.revokeTokenKeyPrefix = revokeTokenKeyPrefix;
const revokeAllDevicesKey = ({ userId }) => `${(0, exports.revokeTokenKeyPrefix)({ userId })}:all`;
exports.revokeAllDevicesKey = revokeAllDevicesKey;
const revokeTokenKey = ({ userId, jti, tokenType, }) => `${(0, exports.revokeTokenKeyPrefix)({ userId })}:${tokenType ?? "TOKEN"}:${jti}`;
exports.revokeTokenKey = revokeTokenKey;
const set = async ({ key, value, ttl, }) => {
    const data = typeof value === "object" ? JSON.stringify(value) : String(value);
    if (redis_connection_1.redisClient.isOpen) {
        try {
            if (typeof ttl === "number") {
                await redis_connection_1.redisClient.set(key, data, { EX: ttl });
            }
            else {
                await redis_connection_1.redisClient.set(key, data);
            }
            return true;
        }
        catch (error) {
            console.warn("Redis set operation failed, using in-memory fallback:", error);
        }
    }
    return setMemoryValue(key, data, ttl);
};
exports.set = set;
const get = async ({ key, parse = true, }) => {
    if (redis_connection_1.redisClient.isOpen) {
        try {
            const data = await redis_connection_1.redisClient.get(key);
            if (!data)
                return null;
            if (!parse)
                return data;
            try {
                return JSON.parse(data);
            }
            catch {
                return data;
            }
        }
        catch (error) {
            console.warn("Redis get operation failed, using in-memory fallback:", error);
        }
    }
    const memoryValue = getMemoryValue(key);
    if (!memoryValue)
        return null;
    if (!parse)
        return memoryValue;
    try {
        return JSON.parse(memoryValue);
    }
    catch {
        return memoryValue;
    }
};
exports.get = get;
const update = async ({ key, value, ttl, }) => {
    if (redis_connection_1.redisClient.isOpen) {
        try {
            const exists = await redis_connection_1.redisClient.exists(key);
            if (!exists)
                return null;
            const data = typeof value === "object" ? JSON.stringify(value) : String(value);
            if (typeof ttl === "number") {
                await redis_connection_1.redisClient.set(key, data, { EX: ttl });
            }
            else {
                await redis_connection_1.redisClient.set(key, data);
            }
            return true;
        }
        catch (error) {
            console.warn("Redis update operation failed, using in-memory fallback:", error);
        }
    }
    if (!existsInMemory(key))
        return null;
    const data = typeof value === "object" ? JSON.stringify(value) : String(value);
    return setMemoryValue(key, data, ttl);
};
exports.update = update;
const del = async ({ key, }) => {
    if (redis_connection_1.redisClient.isOpen) {
        try {
            return Array.isArray(key) ? redis_connection_1.redisClient.del(key) : redis_connection_1.redisClient.del(key);
        }
        catch (error) {
            console.warn("Redis delete operation failed, using in-memory fallback:", error);
        }
    }
    if (Array.isArray(key)) {
        return key.reduce((deletedCount, itemKey) => deletedCount + deleteMemoryValue(itemKey), 0);
    }
    return deleteMemoryValue(key);
};
exports.del = del;
const expire = async ({ key, ttl, }) => {
    if (redis_connection_1.redisClient.isOpen) {
        try {
            return redis_connection_1.redisClient.expire(key, ttl);
        }
        catch (error) {
            console.warn("Redis expire operation failed, using in-memory fallback:", error);
        }
    }
    const currentValue = getMemoryValue(key);
    if (!currentValue)
        return 0;
    setMemoryValue(key, currentValue, ttl);
    return 1;
};
exports.expire = expire;
const ttl = async ({ key, }) => {
    if (redis_connection_1.redisClient.isOpen) {
        try {
            return redis_connection_1.redisClient.ttl(key);
        }
        catch (error) {
            console.warn("Redis ttl operation failed, using in-memory fallback:", error);
        }
    }
    const entry = memoryStore.get(key);
    if (!entry)
        return -2;
    if (entry.expiresAt) {
        const remaining = Math.ceil((entry.expiresAt - Date.now()) / 1000);
        return remaining > 0 ? remaining : -2;
    }
    return -1;
};
exports.ttl = ttl;
const keys = async ({ pattern = "*", }) => {
    if (redis_connection_1.redisClient.isOpen) {
        try {
            return redis_connection_1.redisClient.keys(pattern);
        }
        catch (error) {
            console.warn("Redis keys operation failed, using in-memory fallback:", error);
        }
    }
    return Array.from(memoryStore.keys()).filter((key) => key.includes(pattern.replace(/\*/g, "")));
};
exports.keys = keys;
const revokeToken = async ({ userId, jti, ttl, tokenType = auth_enums_1.TokenTypeEnum.ACCESS, }) => {
    return (0, exports.set)({
        key: (0, exports.revokeTokenKey)({ userId, jti, tokenType }),
        value: "1",
        ...(typeof ttl === "number" ? { ttl } : {}),
    });
};
exports.revokeToken = revokeToken;
const revokeAllUserTokens = async ({ userId, ttl, }) => {
    return (0, exports.set)({
        key: (0, exports.revokeAllDevicesKey)({ userId }),
        value: "1",
        ...(typeof ttl === "number" ? { ttl } : {}),
    });
};
exports.revokeAllUserTokens = revokeAllUserTokens;
const isTokenRevoked = async ({ userId, jti, tokenType, }) => {
    if (!jti)
        return false;
    const tokenRevocation = await (0, exports.get)({
        key: (0, exports.revokeTokenKey)({ userId, jti, ...(tokenType ? { tokenType } : {}) }),
        parse: false,
    });
    if (tokenRevocation)
        return true;
    const allDevicesRevocation = await (0, exports.get)({
        key: (0, exports.revokeAllDevicesKey)({ userId }),
        parse: false,
    });
    return Boolean(allDevicesRevocation);
};
exports.isTokenRevoked = isTokenRevoked;
const FCMKey = (userId) => {
    return `FCM:${String(userId)}`;
};
exports.FCMKey = FCMKey;
const addFCMToken = async ({ userId, token, }) => {
    return redis_connection_1.redisClient.sAdd((0, exports.FCMKey)(userId), token);
};
exports.addFCMToken = addFCMToken;
const getFCMTokens = async ({ userId, }) => {
    return redis_connection_1.redisClient.sMembers((0, exports.FCMKey)(userId));
};
exports.getFCMTokens = getFCMTokens;
const removeFCMToken = async ({ userId, token, }) => {
    return redis_connection_1.redisClient.sRem((0, exports.FCMKey)(userId), token);
};
exports.removeFCMToken = removeFCMToken;
const clearFCMTokens = async ({ userId, }) => {
    return redis_connection_1.redisClient.del((0, exports.FCMKey)(userId));
};
exports.clearFCMTokens = clearFCMTokens;
const hasFCMToken = async ({ userId, token, }) => {
    return Boolean(await redis_connection_1.redisClient.sIsMember((0, exports.FCMKey)(userId), token));
};
exports.hasFCMToken = hasFCMToken;
//# sourceMappingURL=redis.service.js.map