import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { User } from "../models/user.model";



export class UserRepository extends DatabaseRepository<User> {
    constructor(protected override readonly model: Model<User>) {
        super(model);
    }
    
}