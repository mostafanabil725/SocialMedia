import z from "zod";
import { createPostSchema, reactPostSchema } from "./posts.validation";
export type CreatePostDto = z.infer<typeof createPostSchema.body>;
export type ReactPostDto = z.infer<typeof reactPostSchema.body>;
//# sourceMappingURL=post.dto.d.ts.map