import {
  HydratedDocument,
  InferSchemaType,
  model,
  Schema,
  Types,
} from "mongoose";
import { PostAvailabilityEnum, ReactionTypeEnum } from "../../Utils/enums/auth.enums";

const postSchema = new Schema(
  {
    folderId: String,

    content: {
      type: String,
      trim: true,
      maxlength: 5000,
      required: function(this){
        return this.attachments.length === 0
      }
    },

    attachments: [String],
    reactions: [
      {
        userId: {
          type: Types.ObjectId,
          ref: "User",
          required: true,
        },
        type: {
          type: String,
          enum: Object.values(ReactionTypeEnum),
          required: true,
        },
      },
    ],
    tags: [
      {
        type: Types.ObjectId,
        ref: "User",
      },
    ],

    availability: {
      type: String,
      enum: Object.values(PostAvailabilityEnum),
      default: PostAvailabilityEnum.AVAILABLE,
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

    isEdited: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

export type Post = InferSchemaType<typeof postSchema>;
export type PostDocument = HydratedDocument<Post>;

const PostModel = model<Post>("Post", postSchema);

export default PostModel;