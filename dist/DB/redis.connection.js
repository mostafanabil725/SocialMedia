"use strict";
// src/DB/redis.connection.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectRedis = exports.redisClient = void 0;
const redis_1 = require("redis");
const config_service_1 = require("../config/config.service");
exports.redisClient = (0, redis_1.createClient)({
    url: config_service_1.REDIS_URI,
});
exports.redisClient.on("connect", () => {
    console.log("Redis Connected");
});
exports.redisClient.on("error", (error) => {
    console.error("Redis Error:", error);
});
const connectRedis = async () => {
    await exports.redisClient.connect();
};
exports.connectRedis = connectRedis;
//# sourceMappingURL=redis.connection.js.map