import { Server, Socket } from "socket.io";
import { ChatRepository } from "../../DB/repositories/chat.repo";
import { MessageRepository } from "../../DB/repositories/message.repo";
import ChatModel from "../../DB/models/chat.model";
import MessageModel from "../../DB/models/message.model";
import { Types } from "mongoose";

const _chatRepo = new ChatRepository(ChatModel);
const _messageRepo = new MessageRepository(MessageModel);

export const registerChatHandlers = (io: Server, socket: Socket) => {
  const user = socket.data.user;

  socket.on("chat:join_room", async (chatId: string) => {
    try {
      const chat = await _chatRepo.findById({ id: chatId });
      if (!chat) {
        socket.emit("error", { message: "Chat not found" });
        return;
      }

      const isParticipant = chat.participants.some(
        (p) => p.toString() === user._id.toString()
      );
      if (!isParticipant) {
        socket.emit("error", { message: "Not authorized to join this chat" });
        return;
      }

      socket.join(`chat:${chatId}`);
      console.log(`[Socket] User ${user._id} joined chat room: chat:${chatId}`);
    } catch (error) {
      console.error(error);
    }
  });
  socket.on("chat:send_message",
    async (payload: { chatId: string; content?: string; attachments?: string[] }) => {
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

        const isParticipant = chat.participants.some(
          (p) => p.toString() === user._id.toString()
        );
        if (!isParticipant) {
          socket.emit("error", { message: "Not authorized to send messages to this chat" });
          return;
        }

        const messageData: any = {
          chatId: new Types.ObjectId(chatId),
          senderId: new Types.ObjectId(user._id.toString()),
          attachments,
          seenBy: [new Types.ObjectId(user._id.toString())],
        };
        if (content) {
            messageData.content = content;
        }

        const message = await _messageRepo.create(messageData);

        await _chatRepo.updateOne({
          filter: { _id: new Types.ObjectId(chatId) },
          update: { lastMessage: message._id },
        });

        io.to(`chat:${chatId}`).emit("chat:receive_message", message);
      } catch (error) {
        console.error(error);
      }
    }
  );
  socket.on("chat:typing", (payload: { chatId: string; isTyping: boolean }) => {
    const { chatId, isTyping } = payload;
    socket.to(`chat:${chatId}`).emit("chat:typing_status", {
      chatId,
      userId: user._id,
      isTyping,
    });
  });
  socket.on("chat:read_messages", async (payload: { chatId: string; messageIds: string[] }) => {
    try {
      const { chatId, messageIds } = payload;

      await _messageRepo.updateOne({
        filter: { 
            _id: { $in: messageIds.map(id => new Types.ObjectId(id)) },
            chatId: new Types.ObjectId(chatId)
        },
        update: { $addToSet: { seenBy: new Types.ObjectId(user._id.toString()) } },
      });
      io.to(`chat:${chatId}`).emit("chat:messages_read", {
        chatId,
        userId: user._id,
        messageIds,
      });
    } catch (error) {
      console.error(error);
    }
  });
};