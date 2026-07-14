"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIO = exports.initSocket = void 0;
const socket_io_1 = require("socket.io");
const token_1 = require("../Utils/services/token");
const auth_enums_1 = require("../Utils/enums/auth.enums");
const cors_1 = require("../Utils/cors/cors");
require("../types/socket.types");
let io;
const initSocket = (httpServer) => {
    io = new socket_io_1.Server(httpServer, {
        cors: {
            origin: cors_1.corsOptions.origin,
            methods: cors_1.corsOptions.methods,
            credentials: cors_1.corsOptions.credentials,
        },
    });
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth?.token ||
                socket.handshake.headers?.authorization;
            if (!token) {
                return next(new Error("Authentication error: token is required"));
            }
            const rawToken = token.startsWith("Bearer ") ? token.slice(7) : token;
            const tokenService = new token_1.TokenService();
            const { user } = await tokenService.decodedToken({
                authorization: `Bearer ${rawToken}`,
                tokenType: auth_enums_1.TokenTypeEnum.ACCESS,
            });
            socket.data.user = user;
            next();
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Authentication error";
            next(new Error(message));
        }
    });
    io.on("connection", (socket) => {
        const user = socket.data.user;
        console.log(`[Socket] User connected: ${user._id} | socketId: ${socket.id}`);
        socket.join(user._id.toString());
        socket.on("disconnect", (reason) => {
            console.log(`[Socket] User disconnected: ${user._id} | reason: ${reason}`);
        });
        // ── Placeholder events — ready for the chat system ──────────────────
        // These will be fully implemented when the Chat module is built.
        // Keeping them here makes it clear where chat events belong.
        // socket.on("chat:send_message", (payload) => { ... });
        // socket.on("chat:typing",        (payload) => { ... });
        // socket.on("chat:read_messages", (payload) => { ... });
    });
    return io;
};
exports.initSocket = initSocket;
/**
 * Returns the initialised Socket.IO server instance.
 * Import this wherever you need to emit events from outside a socket handler
 * (e.g., from an HTTP route handler).
 *
 * Usage:
 *   import { getIO } from "../socket/socket";
 *   getIO().to(userId).emit("notification", data);
 */
const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO has not been initialised. Call initSocket() first.");
    }
    return io;
};
exports.getIO = getIO;
//# sourceMappingURL=socket.js.map