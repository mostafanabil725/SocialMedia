import { z } from "zod";
export declare const createGroupChatSchema: {
    body: z.ZodObject<{
        groupName: z.ZodString;
        participants: z.ZodArray<z.ZodString>;
        groupImage: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
export declare const sendMessageSchema: {
    params: z.ZodObject<{
        chatId: z.ZodString;
    }, z.core.$strip>;
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        attachments: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
};
export declare const getMessagesSchema: {
    params: z.ZodObject<{
        chatId: z.ZodString;
    }, z.core.$strip>;
    query: z.ZodObject<{
        page: z.ZodOptional<z.ZodString>;
        limit: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
//# sourceMappingURL=chat.validation.d.ts.map