import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { FriendRequest } from "../models/friendReq.model";

export class FriendRequestRepository extends DatabaseRepository<FriendRequest> {
  constructor(protected override readonly model: Model<FriendRequest>) {
    super(model);
  }
}
