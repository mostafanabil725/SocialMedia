import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Comment } from "../models/comment.model";
export declare class CommentRepository extends DatabaseRepository<Comment> {
    protected readonly model: Model<Comment>;
    constructor(model: Model<Comment>);
}
//# sourceMappingURL=comment.repo.d.ts.map