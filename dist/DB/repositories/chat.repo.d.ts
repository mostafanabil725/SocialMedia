import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Chat } from "../models/chat.model";
export declare class ChatRepository extends DatabaseRepository<Chat> {
    protected readonly model: Model<Chat>;
    constructor(model: Model<Chat>);
}
//# sourceMappingURL=chat.repo.d.ts.map