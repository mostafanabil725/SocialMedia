"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatTypeEnum = void 0;
const mongoose_1 = require("mongoose");
var ChatTypeEnum;
(function (ChatTypeEnum) {
    ChatTypeEnum["PRIVATE"] = "PRIVATE";
    ChatTypeEnum["GROUP"] = "GROUP";
})(ChatTypeEnum || (exports.ChatTypeEnum = ChatTypeEnum = {}));
const chatSchema = new mongoose_1.Schema({
    type: {
        type: String,
        enum: Object.values(ChatTypeEnum),
        default: ChatTypeEnum.PRIVATE,
    },
    participants: [
        {
            type: mongoose_1.Types.ObjectId,
            ref: "User",
            required: true,
        },
    ],
    groupName: String,
    groupImage: String,
    lastMessage: {
        type: mongoose_1.Types.ObjectId,
        ref: "Message",
    },
    createdBy: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
        required: true,
    },
    updatedBy: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
    },
    deletedBy: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
    },
    deletedAt: Date,
    restoredAt: Date,
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
chatSchema.index({ participants: 1 });
const ChatModel = (0, mongoose_1.model)("Chat", chatSchema);
exports.default = ChatModel;
//# sourceMappingURL=chat.model.js.map