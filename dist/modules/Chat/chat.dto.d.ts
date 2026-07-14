import { z } from "zod";
import { createGroupChatSchema, sendMessageSchema, getMessagesSchema } from "./chat.validation";
export type CreateGroupChatDto = z.infer<typeof createGroupChatSchema.body>;
export type SendMessageParamsDto = z.infer<typeof sendMessageSchema.params>;
export type SendMessageBodyDto = z.infer<typeof sendMessageSchema.body>;
export type GetMessagesParamsDto = z.infer<typeof getMessagesSchema.params>;
export type GetMessagesQueryDto = z.infer<typeof getMessagesSchema.query>;
//# sourceMappingURL=chat.dto.d.ts.map