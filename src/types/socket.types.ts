import { UserDocument } from "../DB/models/user.model";

// Augment Socket.IO's SocketData interface so socket.data.user is
// strongly typed everywhere in the chat system without casting.
declare module "socket.io" {
  interface SocketData {
    user: UserDocument;
  }
}
