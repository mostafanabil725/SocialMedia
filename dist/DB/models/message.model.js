"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const messageSchema = new mongoose_1.Schema({
    chatId: {
        type: mongoose_1.Types.ObjectId,
        ref: "Chat",
        required: true,
    },
    senderId: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
        required: true,
    },
    content: {
        type: String,
        trim: true,
    },
    attachments: [String],
    seenBy: [
        {
            type: mongoose_1.Types.ObjectId,
            ref: "User",
        },
    ],
    deletedBy: [
        {
            type: mongoose_1.Types.ObjectId,
            ref: "User",
        },
    ],
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
const MessageModel = (0, mongoose_1.model)("Message", messageSchema);
exports.default = MessageModel;
//# sourceMappingURL=message.model.js.map