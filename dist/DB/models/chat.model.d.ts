import { HydratedDocument, InferSchemaType, Schema, Types } from "mongoose";
export declare enum ChatTypeEnum {
    PRIVATE = "PRIVATE",
    GROUP = "GROUP"
}
declare const chatSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    toJSON: {
        virtuals: true;
    };
    toObject: {
        virtuals: true;
    };
}, {
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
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
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export type Chat = InferSchemaType<typeof chatSchema>;
export type ChatDocument = HydratedDocument<Chat>;
declare const ChatModel: import("mongoose").Model<{
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, {
    type: ChatTypeEnum;
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    deletedAt?: NativeDate | null;
    restoredAt?: NativeDate | null;
    updatedBy?: Types.ObjectId | null;
    deletedBy?: Types.ObjectId | null;
    groupName?: string | null;
    groupImage?: string | null;
    lastMessage?: Types.ObjectId | null;
} & import("mongoose").DefaultTimestampProps>;
export default ChatModel;
//# sourceMappingURL=chat.model.d.ts.map