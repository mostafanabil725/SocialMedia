import { z } from "zod";



export const createGroupChatSchema = {
  body: z.object({
    groupName: z.string().min(1, { message: "Group name is required" }),
    participants: z
      .array(z.string())
      .min(1, { message: "At least one participant is required" }),
    groupImage: z.string().optional(),
  }),
};
export const sendMessageSchema = {
  params: z.object({
    chatId: z.string().min(1, { message: "Chat ID is required" }),
  }),
  body: z.object({
    content: z.string().optional(),
    attachments: z.array(z.string()).optional(),
  }).refine((data) => data.content || (data.attachments && data.attachments.length > 0), {
    message: "Message must contain content or attachments",
  }),
};
export const getMessagesSchema = {
  params: z.object({
    chatId: z.string().min(1, { message: "Chat ID is required" }),
  }),
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
};
