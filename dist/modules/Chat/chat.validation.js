"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMessagesSchema = exports.sendMessageSchema = exports.createGroupChatSchema = void 0;
const zod_1 = require("zod");
exports.createGroupChatSchema = {
    body: zod_1.z.object({
        groupName: zod_1.z.string().min(1, { message: "Group name is required" }),
        participants: zod_1.z
            .array(zod_1.z.string())
            .min(1, { message: "At least one participant is required" }),
        groupImage: zod_1.z.string().optional(),
    }),
};
exports.sendMessageSchema = {
    params: zod_1.z.object({
        chatId: zod_1.z.string().min(1, { message: "Chat ID is required" }),
    }),
    body: zod_1.z.object({
        content: zod_1.z.string().optional(),
        attachments: zod_1.z.array(zod_1.z.string()).optional(),
    }).refine((data) => data.content || (data.attachments && data.attachments.length > 0), {
        message: "Message must contain content or attachments",
    }),
};
exports.getMessagesSchema = {
    params: zod_1.z.object({
        chatId: zod_1.z.string().min(1, { message: "Chat ID is required" }),
    }),
    query: zod_1.z.object({
        page: zod_1.z.string().optional(),
        limit: zod_1.z.string().optional(),
    }),
};
//# sourceMappingURL=chat.validation.js.map