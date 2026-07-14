"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replyCommentSchema = exports.createCommentSchema = void 0;
const zod_1 = require("zod");
exports.createCommentSchema = {
    body: zod_1.z.object({
        postId: zod_1.z.string().min(1, { error: "Post ID is required" }),
        content: zod_1.z.string().trim().min(1, { error: "Comment content is required" }).max(5000, { error: "Comment must not exceed 5000 characters" }),
    }),
};
exports.replyCommentSchema = {
    body: zod_1.z.object({
        content: zod_1.z.string().trim().min(1, { error: "Reply content is required" }).max(5000, { error: "Reply must not exceed 5000 characters" }),
    }),
};
//# sourceMappingURL=comments.validation.js.map