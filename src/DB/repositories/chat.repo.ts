import { Model } from "mongoose";
import { DatabaseRepository } from "../database.repo";
import { Chat } from "../models/chat.model";

export class ChatRepository extends DatabaseRepository<Chat> {
  constructor(protected override readonly model: Model<Chat>) {
    super(model);
  }
}
