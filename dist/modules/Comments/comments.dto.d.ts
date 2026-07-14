import z from "zod";
import { createCommentSchema, replyCommentSchema } from "./comments.validation";
export type CreateCommentDto = z.infer<typeof createCommentSchema.body>;
export type ReplyCommentDto = z.infer<typeof replyCommentSchema.body>;
//# sourceMappingURL=comments.dto.d.ts.map