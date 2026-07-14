import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { FriendRequest } from "../models/friendReq.model";
export declare class FriendRequestRepository extends DatabaseRepository<FriendRequest> {
    protected readonly model: Model<FriendRequest>;
    constructor(model: Model<FriendRequest>);
}
//# sourceMappingURL=friendReq.repo.d.ts.map