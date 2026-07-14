import { HydratedDocument, InferSchemaType, Schema, Types } from "mongoose";
declare const messageSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    toJSON: {
        virtuals: true;
    };
    toObject: {
        virtuals: true;
    };
}, {
    attachments: string[];
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    attachments: string[];
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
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
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    attachments: string[];
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export type Message = InferSchemaType<typeof messageSchema>;
export type MessageDocument = HydratedDocument<Message>;
declare const MessageModel: import("mongoose").Model<{
    attachments: string[];
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    attachments: string[];
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
} & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
    attachments: string[];
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, {
    attachments: string[];
    senderId: Types.ObjectId;
    deletedBy: Types.ObjectId[];
    chatId: Types.ObjectId;
    seenBy: Types.ObjectId[];
    content?: string | null;
} & import("mongoose").DefaultTimestampProps>;
export default MessageModel;
//# sourceMappingURL=message.model.d.ts.map