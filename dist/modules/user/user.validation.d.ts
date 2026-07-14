import { z } from "zod";
export declare const userValidation: {};
export declare const sendFriendRequestSchema: {
    params: z.ZodObject<{
        receiverId: z.ZodString;
    }, z.core.$strip>;
};
export declare const cancelFriendRequestSchema: {
    params: z.ZodObject<{
        requestId: z.ZodString;
    }, z.core.$strip>;
};
export declare const acceptFriendRequestSchema: {
    params: z.ZodObject<{
        requestId: z.ZodString;
    }, z.core.$strip>;
};
export declare const rejectFriendRequestSchema: {
    params: z.ZodObject<{
        requestId: z.ZodString;
    }, z.core.$strip>;
};
export type SendFriendRequestDto = z.infer<typeof sendFriendRequestSchema.params>;
export type CancelFriendRequestDto = z.infer<typeof cancelFriendRequestSchema.params>;
export type AcceptFriendRequestDto = z.infer<typeof acceptFriendRequestSchema.params>;
export type RejectFriendRequestDto = z.infer<typeof rejectFriendRequestSchema.params>;
//# sourceMappingURL=user.validation.d.ts.map