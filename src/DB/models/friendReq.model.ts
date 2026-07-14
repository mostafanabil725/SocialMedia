import mongoose, { HydratedDocument, InferSchemaType } from "mongoose";

export const FriendRequestStatusEnum = {
  Pending: "Pending",
  Accepted: "Accepted",
  Rejected: "Rejected",
  Cancelled: "Cancelled",
} as const;

const friendRequestSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Sender is required"],
    },

    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Receiver is required"],
    },

    status: {
      type: String,
      enum: Object.values(FriendRequestStatusEnum),
      default: FriendRequestStatusEnum.Pending,
    },

    acceptedAt: Date,
    rejectedAt: Date,
    cancelledAt: Date,

    actionBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

friendRequestSchema.index(
  {
    senderId: 1,
    receiverId: 1,
  },
  {
    unique: true,
  }
);

export type FriendRequest = InferSchemaType<typeof friendRequestSchema>;
export type FriendRequestDocument = HydratedDocument<FriendRequest>;

export const FriendRequestModel = mongoose.model<FriendRequest>(
  "FriendRequest",
  friendRequestSchema
);