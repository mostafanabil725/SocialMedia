import { Server as HttpServer } from "http";
import { Server as SocketServer } from "socket.io";
import "../types/socket.types";
export declare const initSocket: (httpServer: HttpServer) => SocketServer;
/**
 * Returns the initialised Socket.IO server instance.
 * Import this wherever you need to emit events from outside a socket handler
 * (e.g., from an HTTP route handler).
 *
 * Usage:
 *   import { getIO } from "../socket/socket";
 *   getIO().to(userId).emit("notification", data);
 */
export declare const getIO: () => SocketServer;
//# sourceMappingURL=socket.d.ts.map