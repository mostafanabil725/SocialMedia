import { z } from "zod";
export declare const createCommentSchema: {
    body: z.ZodObject<{
        postId: z.ZodString;
        content: z.ZodString;
    }, z.core.$strip>;
};
export declare const replyCommentSchema: {
    body: z.ZodObject<{
        content: z.ZodString;
    }, z.core.$strip>;
};
//# sourceMappingURL=comments.validation.d.ts.map