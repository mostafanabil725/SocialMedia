import { Request, Response } from "express";
import { ChatRepository } from "../../DB/repositories/chat.repo";
import { MessageRepository } from "../../DB/repositories/message.repo";
import ChatModel, { ChatTypeEnum } from "../../DB/models/chat.model";
import MessageModel from "../../DB/models/message.model";
import { UserRepository } from "../../DB/repositories/user.repo";
import UserModel from "../../DB/models/user.model";
import { BadRequestException, NotFoundException } from "../../Utils/response/error.response";
import { Types } from "mongoose";
import {
  CreateGroupChatDto,
  SendMessageParamsDto,
  SendMessageBodyDto,
  GetMessagesParamsDto,
  GetMessagesQueryDto,
} from "./chat.dto";
import { getIO } from "../gateway/gateway";

class ChatService {
  private readonly _chatRepo = new ChatRepository(ChatModel);
  private readonly _messageRepo = new MessageRepository(MessageModel);
  private readonly _userRepo = new UserRepository(UserModel);

  
  getChats = async (req: Request, res: Response): Promise<Response> => {
    const userId = req.user?._id;
    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const chats = await this._chatRepo.find({
      filter: { participants: userId },
      options: { sort: { updatedAt: -1 } },
    });

    return res.status(200).json({ message: "Chats fetched successfully", data: { chats } });
  };
  createGroupChat = async (req: Request, res: Response): Promise<Response> => {
    const userId = req.user?._id;
    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const { groupName, participants, groupImage }: CreateGroupChatDto = req.body;
    const participantIds = new Set(participants.map(id => id.toString()));
    participantIds.add(userId.toString());

    if (participantIds.size < 2) {
      throw new BadRequestException("Group must have at least one other participant");
    }
    const validUsers = await this._userRepo.find({
      filter: { _id: { $in: Array.from(participantIds).map(id => new Types.ObjectId(id)) } }
    });

    if (validUsers.length !== participantIds.size) {
      throw new BadRequestException("One or more participants not found");
    }

    const chatData: any = {
      type: ChatTypeEnum.GROUP,
      participants: Array.from(participantIds).map(id => new Types.ObjectId(id)),
      groupName,
      createdBy: new Types.ObjectId(userId.toString()),
    };
    if (groupImage) {
        chatData.groupImage = groupImage;
    }

    const chat = await this._chatRepo.create(chatData);

    return res.status(201).json({ message: "Group chat created", data: { chat } });
  };
  getChatMessages = async (req: Request, res: Response): Promise<Response> => {
    const userId = req.user?._id;
    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const { chatId }: GetMessagesParamsDto = req.params as GetMessagesParamsDto;
    const { page = "1", limit = "20" }: GetMessagesQueryDto = req.query as GetMessagesQueryDto;

    const chat = await this._chatRepo.findById({ id: chatId });
    if (!chat) {
      throw new NotFoundException("Chat not found");
    }

    const isParticipant = chat.participants.some(p => p.toString() === userId.toString());
    if (!isParticipant) {
      throw new BadRequestException("You are not a participant of this chat");
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const messages = await this._messageRepo.find({
      filter: { chatId: new Types.ObjectId(chatId) },
      options: {
        sort: { createdAt: -1 },
        skip,
        limit: parseInt(limit),
      },
    });

    return res.status(200).json({ message: "Messages fetched successfully", data: { messages } });
  };
  sendMessage = async (req: Request, res: Response): Promise<Response> => {
    const userId = req.user?._id;
    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    const { chatId }: SendMessageParamsDto = req.params as SendMessageParamsDto;
    const { content, attachments = [] }: SendMessageBodyDto = req.body;

    const chat = await this._chatRepo.findById({ id: chatId });
    if (!chat) {
      throw new NotFoundException("Chat not found");
    }

    const isParticipant = chat.participants.some(p => p.toString() === userId.toString());
    if (!isParticipant) {
      throw new BadRequestException("You are not a participant of this chat");
    }

    const messageData: any = {
      chatId: new Types.ObjectId(chatId),
      senderId: new Types.ObjectId(userId.toString()),
      attachments,
      seenBy: [new Types.ObjectId(userId.toString())],
    };
    if (content) {
        messageData.content = content;
    }

    const message = await this._messageRepo.create(messageData);

    await this._chatRepo.updateOne({
      filter: { _id: new Types.ObjectId(chatId) },
      update: { lastMessage: message._id },
    });

    const io = getIO();
    io.to(`chat:${chatId}`).emit("chat:receive_message", message);

    return res.status(201).json({ message: "Message sent successfully", data: { message } });
  };
}

export default new ChatService();
