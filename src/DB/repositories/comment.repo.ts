import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Comment } from "../models/comment.model";

export class CommentRepository extends DatabaseRepository<Comment> {
  constructor(protected override readonly model: Model<Comment>) {
    super(model);
  }
}
