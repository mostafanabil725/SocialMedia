import { z } from "zod";



export const userValidation = {}; 

const receiverIdParam = z.object({
  receiverId: z.string().min(1, { message: "Receiver ID is required" }),
});

const requestIdParam = z.object({
  requestId: z.string().min(1, { message: "Friend request ID is required" }),
});

export const sendFriendRequestSchema = {
  params: receiverIdParam,
};
export const cancelFriendRequestSchema = {
  params: requestIdParam,
};
export const acceptFriendRequestSchema = {
  params: requestIdParam,
};
export const rejectFriendRequestSchema = {
  params: requestIdParam,
};


export type SendFriendRequestDto = z.infer<typeof sendFriendRequestSchema.params>;
export type CancelFriendRequestDto = z.infer<typeof cancelFriendRequestSchema.params>;
export type AcceptFriendRequestDto = z.infer<typeof acceptFriendRequestSchema.params>;
export type RejectFriendRequestDto = z.infer<typeof rejectFriendRequestSchema.params>;
