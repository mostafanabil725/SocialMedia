"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chat_repo_1 = require("../../DB/repositories/chat.repo");
const message_repo_1 = require("../../DB/repositories/message.repo");
const chat_model_1 = __importStar(require("../../DB/models/chat.model"));
const message_model_1 = __importDefault(require("../../DB/models/message.model"));
const user_repo_1 = require("../../DB/repositories/user.repo");
const user_model_1 = __importDefault(require("../../DB/models/user.model"));
const error_response_1 = require("../../Utils/response/error.response");
const mongoose_1 = require("mongoose");
const gateway_1 = require("../gateway/gateway");
class ChatService {
    _chatRepo = new chat_repo_1.ChatRepository(chat_model_1.default);
    _messageRepo = new message_repo_1.MessageRepository(message_model_1.default);
    _userRepo = new user_repo_1.UserRepository(user_model_1.default);
    getChats = async (req, res) => {
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const chats = await this._chatRepo.find({
            filter: { participants: userId },
            options: { sort: { updatedAt: -1 } },
        });
        return res.status(200).json({ message: "Chats fetched successfully", data: { chats } });
    };
    createGroupChat = async (req, res) => {
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const { groupName, participants, groupImage } = req.body;
        const participantIds = new Set(participants.map(id => id.toString()));
        participantIds.add(userId.toString());
        if (participantIds.size < 2) {
            throw new error_response_1.BadRequestException("Group must have at least one other participant");
        }
        const validUsers = await this._userRepo.find({
            filter: { _id: { $in: Array.from(participantIds).map(id => new mongoose_1.Types.ObjectId(id)) } }
        });
        if (validUsers.length !== participantIds.size) {
            throw new error_response_1.BadRequestException("One or more participants not found");
        }
        const chatData = {
            type: chat_model_1.ChatTypeEnum.GROUP,
            participants: Array.from(participantIds).map(id => new mongoose_1.Types.ObjectId(id)),
            groupName,
            createdBy: new mongoose_1.Types.ObjectId(userId.toString()),
        };
        if (groupImage) {
            chatData.groupImage = groupImage;
        }
        const chat = await this._chatRepo.create(chatData);
        return res.status(201).json({ message: "Group chat created", data: { chat } });
    };
    getChatMessages = async (req, res) => {
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const { chatId } = req.params;
        const { page = "1", limit = "20" } = req.query;
        const chat = await this._chatRepo.findById({ id: chatId });
        if (!chat) {
            throw new error_response_1.NotFoundException("Chat not found");
        }
        const isParticipant = chat.participants.some(p => p.toString() === userId.toString());
        if (!isParticipant) {
            throw new error_response_1.BadRequestException("You are not a participant of this chat");
        }
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const messages = await this._messageRepo.find({
            filter: { chatId: new mongoose_1.Types.ObjectId(chatId) },
            options: {
                sort: { createdAt: -1 },
                skip,
                limit: parseInt(limit),
            },
        });
        return res.status(200).json({ message: "Messages fetched successfully", data: { messages } });
    };
    sendMessage = async (req, res) => {
        const userId = req.user?._id;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        const { chatId } = req.params;
        const { content, attachments = [] } = req.body;
        const chat = await this._chatRepo.findById({ id: chatId });
        if (!chat) {
            throw new error_response_1.NotFoundException("Chat not found");
        }
        const isParticipant = chat.participants.some(p => p.toString() === userId.toString());
        if (!isParticipant) {
            throw new error_response_1.BadRequestException("You are not a participant of this chat");
        }
        const messageData = {
            chatId: new mongoose_1.Types.ObjectId(chatId),
            senderId: new mongoose_1.Types.ObjectId(userId.toString()),
            attachments,
            seenBy: [new mongoose_1.Types.ObjectId(userId.toString())],
        };
        if (content) {
            messageData.content = content;
        }
        const message = await this._messageRepo.create(messageData);
        await this._chatRepo.updateOne({
            filter: { _id: new mongoose_1.Types.ObjectId(chatId) },
            update: { lastMessage: message._id },
        });
        const io = (0, gateway_1.getIO)();
        io.to(`chat:${chatId}`).emit("chat:receive_message", message);
        return res.status(201).json({ message: "Message sent successfully", data: { message } });
    };
}
exports.default = new ChatService();
//# sourceMappingURL=chat.service.js.map