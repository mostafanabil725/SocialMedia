import { z } from "zod";
import { PostAvailabilityEnum, ReactionTypeEnum } from "../../Utils/enums/auth.enums";

export const createPostSchema = {
  body: z
    .object({
      folderId: z.string().optional(),
      content: z
        .string()
        .trim()
        .max(5000, {
          error: "Content must not exceed 5000 characters",
        })
        .optional(),
      attachments: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      availability: z
        .enum(Object.values(PostAvailabilityEnum) as [string, ...string[]])
        .optional(),
    })
    .refine(
      (data) =>
        Boolean(data.content?.trim()) || data.attachments.length > 0,
      {
        error: "Post must contain content or at least one attachment",
        path: ["content"],
      }
    ),
};

export const reactPostSchema = {
  params: z.object({
    postId: z.string().min(1, { message: "Post ID is required" }),
  }),
  body: z.object({
    reactionType: z.enum(
      Object.values(ReactionTypeEnum) as [string, ...string[]],
      { error: `Reaction type must be one of: ${Object.values(ReactionTypeEnum).join(", ")}` }
    ),
  }),
};
