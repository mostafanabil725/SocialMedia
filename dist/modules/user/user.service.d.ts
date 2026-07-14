import { Request, Response } from "express";
declare class UserService {
    private readonly _friendReqRepo;
    private readonly _userRepo;
    getProfile: (req: Request, res: Response) => Promise<Response>;
    sendFriendRequest: (req: Request, res: Response) => Promise<Response>;
    cancelFriendRequest: (req: Request, res: Response) => Promise<Response>;
    acceptFriendRequest: (req: Request, res: Response) => Promise<Response>;
    rejectFriendRequest: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: UserService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map