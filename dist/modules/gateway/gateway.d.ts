import { Server as HttpServer } from "http";
import { Server as SocketServer } from "socket.io";
import "../../types/socket.types";
export declare const initSocket: (httpServer: HttpServer) => SocketServer;
export declare const getIO: () => SocketServer;
//# sourceMappingURL=gateway.d.ts.map