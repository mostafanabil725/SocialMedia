import { HydratedDocument, InferSchemaType, Schema, Types } from "mongoose";
import { PostAvailabilityEnum, ReactionTypeEnum } from "../../Utils/enums/auth.enums";
declare const postSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    toJSON: {
        virtuals: true;
    };
    toObject: {
        virtuals: true;
    };
}, {
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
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
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export type Post = InferSchemaType<typeof postSchema>;
export type PostDocument = HydratedDocument<Post>;
declare const PostModel: import("mongoose").Model<{
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, {
    attachments: string[];
    reactions: Types.DocumentArray<{
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, Types.Subdocument<import("mongodb").ObjectId, unknown, {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }, {}, {}> & {
        type: ReactionTypeEnum;
        userId: Types.ObjectId;
    }>;
    tags: Types.ObjectId[];
    availability: PostAvailabilityEnum;
    createdBy: Types.ObjectId;
    isEdited: boolean;
    folderId?: string | null;
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    content?: string | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps>;
export default PostModel;
//# sourceMappingURL=post.model.d.ts.map