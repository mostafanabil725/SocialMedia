import { Request, Response } from "express";
declare class CommentsService {
    private readonly _commentRepo;
    private readonly _userRepo;
    createComment: (req: Request, res: Response) => Promise<Response>;
    replyToComment: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: CommentsService;
export default _default;
//# sourceMappingURL=comments.service.d.ts.map