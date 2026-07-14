import { HydratedDocument, InferSchemaType, model, Schema, Types } from "mongoose";

export enum ChatTypeEnum {
  PRIVATE = "PRIVATE",
  GROUP = "GROUP",
}

const chatSchema = new Schema(
  {
    type: {
      type: String,
      enum: Object.values(ChatTypeEnum),
      default: ChatTypeEnum.PRIVATE,
    },

    participants: [
      {
        type: Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    groupName: String,

    groupImage: String,

    lastMessage: {
      type: Types.ObjectId,
      ref: "Message",
    },

    createdBy: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: Types.ObjectId,
      ref: "User",
    },

    deletedBy: {
      type: Types.ObjectId,
      ref: "User",
    },

    deletedAt: Date,

    restoredAt: Date,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

chatSchema.index({ participants: 1 });

export type Chat = InferSchemaType<typeof chatSchema>;
export type ChatDocument = HydratedDocument<Chat>;

const ChatModel = model<Chat>("Chat", chatSchema);

export default ChatModel;