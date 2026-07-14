import { z } from "zod";

export const createCommentSchema = {
  body: z.object({
    postId: z.string().min(1, { error: "Post ID is required" }),
    content: z.string().trim().min(1, { error: "Comment content is required" }).max(5000, { error: "Comment must not exceed 5000 characters" }),
  }),
};

export const replyCommentSchema = {
  body: z.object({
    content: z.string().trim().min(1, { error: "Reply content is required" }).max(5000, { error: "Reply must not exceed 5000 characters" }),
  }),
};

