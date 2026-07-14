"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reactPostSchema = exports.createPostSchema = void 0;
const zod_1 = require("zod");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
exports.createPostSchema = {
    body: zod_1.z
        .object({
        folderId: zod_1.z.string().optional(),
        content: zod_1.z
            .string()
            .trim()
            .max(5000, {
            error: "Content must not exceed 5000 characters",
        })
            .optional(),
        attachments: zod_1.z.array(zod_1.z.string()).default([]),
        tags: zod_1.z.array(zod_1.z.string()).default([]),
        availability: zod_1.z
            .enum(Object.values(auth_enums_1.PostAvailabilityEnum))
            .optional(),
    })
        .refine((data) => Boolean(data.content?.trim()) || data.attachments.length > 0, {
        error: "Post must contain content or at least one attachment",
        path: ["content"],
    }),
};
exports.reactPostSchema = {
    params: zod_1.z.object({
        postId: zod_1.z.string().min(1, { message: "Post ID is required" }),
    }),
    body: zod_1.z.object({
        reactionType: zod_1.z.enum(Object.values(auth_enums_1.ReactionTypeEnum), { error: `Reaction type must be one of: ${Object.values(auth_enums_1.ReactionTypeEnum).join(", ")}` }),
    }),
};
//# sourceMappingURL=posts.validation.js.map