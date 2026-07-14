import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Post } from "../models/post.model";



export class PostRepository extends DatabaseRepository<Post> {
    constructor(protected override readonly model: Model<Post>) {
        super(model);
    }
    
}