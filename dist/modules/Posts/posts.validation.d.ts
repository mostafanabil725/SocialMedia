import { z } from "zod";
export declare const createPostSchema: {
    body: z.ZodObject<{
        folderId: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        attachments: z.ZodDefault<z.ZodArray<z.ZodString>>;
        tags: z.ZodDefault<z.ZodArray<z.ZodString>>;
        availability: z.ZodOptional<z.ZodEnum<{
            [x: string]: string;
        }>>;
    }, z.core.$strip>;
};
export declare const reactPostSchema: {
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strip>;
    body: z.ZodObject<{
        reactionType: z.ZodEnum<{
            [x: string]: string;
        }>;
    }, z.core.$strip>;
};
//# sourceMappingURL=posts.validation.d.ts.map