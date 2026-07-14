import { Request, Response } from "express";
declare class ChatService {
    private readonly _chatRepo;
    private readonly _messageRepo;
    private readonly _userRepo;
    getChats: (req: Request, res: Response) => Promise<Response>;
    createGroupChat: (req: Request, res: Response) => Promise<Response>;
    getChatMessages: (req: Request, res: Response) => Promise<Response>;
    sendMessage: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: ChatService;
export default _default;
//# sourceMappingURL=chat.service.d.ts.map