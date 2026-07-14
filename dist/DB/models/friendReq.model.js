"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FriendRequestModel = exports.FriendRequestStatusEnum = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
exports.FriendRequestStatusEnum = {
    Pending: "Pending",
    Accepted: "Accepted",
    Rejected: "Rejected",
    Cancelled: "Cancelled",
};
const friendRequestSchema = new mongoose_1.default.Schema({
    senderId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Sender is required"],
    },
    receiverId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Receiver is required"],
    },
    status: {
        type: String,
        enum: Object.values(exports.FriendRequestStatusEnum),
        default: exports.FriendRequestStatusEnum.Pending,
    },
    acceptedAt: Date,
    rejectedAt: Date,
    cancelledAt: Date,
    actionBy: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
    },
}, {
    timestamps: true,
});
friendRequestSchema.index({
    senderId: 1,
    receiverId: 1,
}, {
    unique: true,
});
exports.FriendRequestModel = mongoose_1.default.model("FriendRequest", friendRequestSchema);
//# sourceMappingURL=friendReq.model.js.map