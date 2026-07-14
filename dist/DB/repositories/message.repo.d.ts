import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Message } from "../models/message.model";
export declare class MessageRepository extends DatabaseRepository<Message> {
    protected readonly model: Model<Message>;
    constructor(model: Model<Message>);
}
//# sourceMappingURL=message.repo.d.ts.map