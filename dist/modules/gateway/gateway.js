"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIO = exports.initSocket = void 0;
const socket_io_1 = require("socket.io");
const token_1 = require("../../Utils/services/token");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const cors_1 = require("../../Utils/cors/cors");
const chat_gateway_1 = require("../Chat/chat.gateway");
require("../../types/socket.types");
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
        // Register Chat Module Handlers
        (0, chat_gateway_1.registerChatHandlers)(io, socket);
    });
    return io;
};
exports.initSocket = initSocket;
const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO has not been initialised. Call initSocket() first.");
    }
    return io;
};
exports.getIO = getIO;
//# sourceMappingURL=gateway.js.map