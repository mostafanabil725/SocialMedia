"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatRouter = void 0;
const express_1 = require("express");
const chat_service_1 = __importDefault(require("./chat.service"));
const validation_middleware_1 = __importDefault(require("../../middlewares/validation.middleware"));
const authentication_middleware_1 = require("../../middlewares/authentication.middleware");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const chat_validation_1 = require("./chat.validation");
const chatRouter = (0, express_1.Router)();
exports.chatRouter = chatRouter;
chatRouter.get("/", (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), chat_service_1.default.getChats);
chatRouter.post("/group", (0, validation_middleware_1.default)(chat_validation_1.createGroupChatSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), chat_service_1.default.createGroupChat);
chatRouter.get("/:chatId/messages", (0, validation_middleware_1.default)(chat_validation_1.getMessagesSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), chat_service_1.default.getChatMessages);
chatRouter.post("/:chatId/messages", (0, validation_middleware_1.default)(chat_validation_1.sendMessageSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), chat_service_1.default.sendMessage);
//# sourceMappingURL=chat.controller.js.map