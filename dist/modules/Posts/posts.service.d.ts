import { Request, Response } from "express";
declare class PostsService {
    private readonly _postRepo;
    private readonly _userRepo;
    createPost: (req: Request, res: Response) => Promise<Response>;
    reactToPost: (req: Request, res: Response) => Promise<Response>;
    removeReaction: (req: Request, res: Response) => Promise<Response>;
    getPost: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: PostsService;
export default _default;
//# sourceMappingURL=posts.service.d.ts.map