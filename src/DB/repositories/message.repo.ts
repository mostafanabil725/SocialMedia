import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Message } from "../models/message.model";

export class MessageRepository extends DatabaseRepository<Message> {
  constructor(protected override readonly model: Model<Message>) {
    super(model);
  }
}
