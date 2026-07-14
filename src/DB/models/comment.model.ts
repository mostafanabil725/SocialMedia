import { HydratedDocument, InferSchemaType, model, Schema, Types } from "mongoose";

const commentSchema = new Schema(
  {
    postId: {
      type: Types.ObjectId,
      ref: "Post",
      required: true,
    },
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      trim: true,
      required: true,
      maxlength: 5000,
    },
    parentCommentId: {
      type: Types.ObjectId,
      ref: "Comment",
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

export type Comment = InferSchemaType<typeof commentSchema>;
export type CommentDocument = HydratedDocument<Comment>;

const CommentModel = model<Comment>("Comment", commentSchema);

export default CommentModel;
