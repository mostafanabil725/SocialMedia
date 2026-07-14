"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerChatHandlers = void 0;
const chat_repo_1 = require("../../DB/repositories/chat.repo");
const message_repo_1 = require("../../DB/repositories/message.repo");
const chat_model_1 = __importDefault(require("../../DB/models/chat.model"));
const message_model_1 = __importDefault(require("../../DB/models/message.model"));
const mongoose_1 = require("mongoose");
const _chatRepo = new chat_repo_1.ChatRepository(chat_model_1.default);
const _messageRepo = new message_repo_1.MessageRepository(message_model_1.default);
const registerChatHandlers = (io, socket) => {
    const user = socket.data.user;
    socket.on("chat:join_room", async (chatId) => {
        try {
            const chat = await _chatRepo.findById({ id: chatId });
            if (!chat) {
                socket.emit("error", { message: "Chat not found" });
                return;
            }
            const isParticipant = chat.participants.some((p) => p.toString() === user._id.toString());
            if (!isParticipant) {
                socket.emit("error", { message: "Not authorized to join this chat" });
                return;
            }
            socket.join(`chat:${chatId}`);
            console.log(`[Socket] User ${user._id} joined chat room: chat:${chatId}`);
        }
        catch (error) {
            console.error(error);
        }
    });
    socket.on("chat:send_message", async (payload) => {
        try {
            const { chatId, content, attachments = [] } = payload;
            if (!content && attachments.length === 0) {
                socket.emit("error", { message: "Message must contain content or attachments" });
                return;
            }
            const chat = await _chatRepo.findById({ id: chatId });
            if (!chat) {
                socket.emit("error", { message: "Chat not found" });
                return;
            }
            const isParticipant = chat.participants.some((p) => p.toString() === user._id.toString());
            if (!isParticipant) {
                socket.emit("error", { message: "Not authorized to send messages to this chat" });
                return;
            }
            const messageData = {
                chatId: new mongoose_1.Types.ObjectId(chatId),
                senderId: new mongoose_1.Types.ObjectId(user._id.toString()),
                attachments,
                seenBy: [new mongoose_1.Types.ObjectId(user._id.toString())],
            };
            if (content) {
                messageData.content = content;
            }
            const message = await _messageRepo.create(messageData);
            await _chatRepo.updateOne({
                filter: { _id: new mongoose_1.Types.ObjectId(chatId) },
                update: { lastMessage: message._id },
            });
            io.to(`chat:${chatId}`).emit("chat:receive_message", message);
        }
        catch (error) {
            console.error(error);
        }
    });
    socket.on("chat:typing", (payload) => {
        const { chatId, isTyping } = payload;
        socket.to(`chat:${chatId}`).emit("chat:typing_status", {
            chatId,
            userId: user._id,
            isTyping,
        });
    });
    socket.on("chat:read_messages", async (payload) => {
        try {
            const { chatId, messageIds } = payload;
            await _messageRepo.updateOne({
                filter: {
                    _id: { $in: messageIds.map(id => new mongoose_1.Types.ObjectId(id)) },
                    chatId: new mongoose_1.Types.ObjectId(chatId)
                },
                update: { $addToSet: { seenBy: new mongoose_1.Types.ObjectId(user._id.toString()) } },
            });
            io.to(`chat:${chatId}`).emit("chat:messages_read", {
                chatId,
                userId: user._id,
                messageIds,
            });
        }
        catch (error) {
            console.error(error);
        }
    });
};
exports.registerChatHandlers = registerChatHandlers;
//# sourceMappingURL=chat.gateway.js.map