import { Router } from "express";
import ChatService from "./chat.service";
import validationMiddleware from "../../middlewares/validation.middleware";
import { authentication } from "../../middlewares/authentication.middleware";
import { TokenTypeEnum } from "../../Utils/enums/auth.enums";
import {
  createGroupChatSchema,
  sendMessageSchema,
  getMessagesSchema,
} from "./chat.validation";

const chatRouter: Router = Router();
chatRouter.get(
  "/",
  authentication(TokenTypeEnum.ACCESS),
  ChatService.getChats
);
chatRouter.post(
  "/group",
  validationMiddleware(createGroupChatSchema),
  authentication(TokenTypeEnum.ACCESS),
  ChatService.createGroupChat
);
chatRouter.get(
  "/:chatId/messages",
  validationMiddleware(getMessagesSchema),
  authentication(TokenTypeEnum.ACCESS),
  ChatService.getChatMessages
);
chatRouter.post(
  "/:chatId/messages",
  validationMiddleware(sendMessageSchema),
  authentication(TokenTypeEnum.ACCESS),
  ChatService.sendMessage
);

export { chatRouter };
