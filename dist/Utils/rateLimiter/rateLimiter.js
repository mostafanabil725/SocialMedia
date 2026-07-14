"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.unblockIP = exports.blockIP = exports.getBlockedIPs = exports.checkBlockedIP = exports.rateLimiterMiddleware = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const blockedIPs = new Set();
exports.rateLimiterMiddleware = (0, express_rate_limit_1.default)({
    windowMs: 3 * 60 * 1000,
    max: 10,
    message: 'Too many requests , please try again later',
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
        return req.ip || req.socket.remoteAddress || 'unknown';
    },
    handler: (req, res, _next, options) => {
        const clientIP = req.ip || req.socket.remoteAddress || 'unknown';
        blockedIPs.add(clientIP);
        setTimeout(() => {
            blockedIPs.delete(clientIP);
        }, 3 * 60 * 1000);
        res.status(options.statusCode || 429).json({
            success: false,
            message: options.message,
        });
    },
    skip: (_req) => {
        return false;
    },
});
const checkBlockedIP = (req, res, next) => {
    const clientIP = req.ip || req.socket.remoteAddress || 'unknown';
    if (blockedIPs.has(clientIP)) {
        return res.status(429).json({
            success: false,
            message: 'Too many requests , please try again later',
        });
    }
    next();
};
exports.checkBlockedIP = checkBlockedIP;
const getBlockedIPs = () => {
    return Array.from(blockedIPs);
};
exports.getBlockedIPs = getBlockedIPs;
const blockIP = (ip) => {
    blockedIPs.add(ip);
    setTimeout(() => {
        blockedIPs.delete(ip);
    }, 3 * 60 * 1000);
};
exports.blockIP = blockIP;
const unblockIP = (ip) => {
    blockedIPs.delete(ip);
};
exports.unblockIP = unblockIP;
//# sourceMappingURL=rateLimiter.js.map