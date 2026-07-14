import mongoose, { HydratedDocument, InferSchemaType } from "mongoose";
export declare const FriendRequestStatusEnum: {
    readonly Pending: "Pending";
    readonly Accepted: "Accepted";
    readonly Rejected: "Rejected";
    readonly Cancelled: "Cancelled";
};
declare const friendRequestSchema: mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export type FriendRequest = InferSchemaType<typeof friendRequestSchema>;
export type FriendRequestDocument = HydratedDocument<FriendRequest>;
export declare const FriendRequestModel: mongoose.Model<{
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
} & mongoose.DefaultTimestampProps, {}, {}, {}, mongoose.Document<unknown, {}, {
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
} & mongoose.DefaultTimestampProps, {}, mongoose.DefaultSchemaOptions> & {
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, {
    senderId: mongoose.Types.ObjectId;
    receiverId: mongoose.Types.ObjectId;
    status: "Pending" | "Accepted" | "Rejected" | "Cancelled";
    acceptedAt?: NativeDate | null;
    rejectedAt?: NativeDate | null;
    cancelledAt?: NativeDate | null;
    actionBy?: mongoose.Types.ObjectId | null;
} & mongoose.DefaultTimestampProps>;
export {};
//# sourceMappingURL=friendReq.model.d.ts.map