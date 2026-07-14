import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { User } from "../models/user.model";
export declare class UserRepository extends DatabaseRepository<User> {
    protected readonly model: Model<User>;
    constructor(model: Model<User>);
}
//# sourceMappingURL=user.repo.d.ts.map