import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Post } from "../models/post.model";
export declare class PostRepository extends DatabaseRepository<Post> {
    protected readonly model: Model<Post>;
    constructor(model: Model<Post>);
}
//# sourceMappingURL=post.repo.d.ts.map