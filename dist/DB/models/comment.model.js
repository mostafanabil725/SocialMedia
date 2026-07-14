"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const commentSchema = new mongoose_1.Schema({
    postId: {
        type: mongoose_1.Types.ObjectId,
        ref: "Post",
        required: true,
    },
    userId: {
        type: mongoose_1.Types.ObjectId,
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
        type: mongoose_1.Types.ObjectId,
        ref: "Comment",
        default: null,
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
const CommentModel = (0, mongoose_1.model)("Comment", commentSchema);
exports.default = CommentModel;
//# sourceMappingURL=comment.model.js.map