import { HydratedDocument, InferSchemaType, Schema, Types } from "mongoose";
declare const commentSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    toJSON: {
        virtuals: true;
    };
    toObject: {
        virtuals: true;
    };
}, {
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps" | "toJSON" | "toObject"> & {
    timestamps: true;
    toJSON: {
        virtuals: true;
    };
    toObject: {
        virtuals: true;
    };
}> & Omit<{
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export type Comment = InferSchemaType<typeof commentSchema>;
export type CommentDocument = HydratedDocument<Comment>;
declare const CommentModel: import("mongoose").Model<{
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, {
    userId: Types.ObjectId;
    content: string;
    postId: Types.ObjectId;
    parentCommentId?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps>;
export default CommentModel;
//# sourceMappingURL=comment.model.d.ts.map