import { Server as HttpServer } from "http";
import { Server as SocketServer, Socket } from "socket.io";
import { TokenService } from "../../Utils/services/token";
import { TokenTypeEnum } from "../../Utils/enums/auth.enums";
import { corsOptions } from "../../Utils/cors/cors";
import { registerChatHandlers } from "../Chat/chat.gateway";

import "../../types/socket.types";

let io: SocketServer;


export const initSocket = (httpServer: HttpServer): SocketServer => {
  io = new SocketServer(httpServer, {
    cors: {
      origin: corsOptions.origin,
      methods: corsOptions.methods,
      credentials: corsOptions.credentials,
    },
  });
  io.use(async (socket: Socket, next) => {
    try {
      const token =
        (socket.handshake.auth?.token as string | undefined) ||
        (socket.handshake.headers?.authorization as string | undefined);
      if (!token) {
        return next(new Error("Authentication error: token is required"));
      }
      const rawToken = token.startsWith("Bearer ") ? token.slice(7) : token;
      const tokenService = new TokenService();
      const { user } = await tokenService.decodedToken({
        authorization: `Bearer ${rawToken}`,
        tokenType: TokenTypeEnum.ACCESS,
      });
      socket.data.user = user;
      next();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Authentication error";
      next(new Error(message));
    }
  });

  io.on("connection", (socket: Socket) => {
    const user = socket.data.user;
    console.log(`[Socket] User connected: ${user._id} | socketId: ${socket.id}`);
    socket.join(user._id.toString());
    
    socket.on("disconnect", (reason: string) => {
      console.log(
        `[Socket] User disconnected: ${user._id} | reason: ${reason}`
      );
    });

    
    registerChatHandlers(io, socket);
  });

  return io;
};
export const getIO = (): SocketServer => {
  if (!io) {
    throw new Error("Socket.IO has not been initialised. Call initSocket() first.");
  }
  return io;
};
