import { UserDocument } from "../DB/models/user.model";
declare module "socket.io" {
    interface SocketData {
        user: UserDocument;
    }
}
//# sourceMappingURL=socket.types.d.ts.map