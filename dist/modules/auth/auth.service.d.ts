import { Request, Response } from "express";
import { TokenPayload } from "google-auth-library";
declare class AuthenticationService {
    private readonly _userRepo;
    private readonly _tokenService;
    constructor();
    signUp: (req: Request, res: Response) => Promise<Response>;
    confirmEmail: (req: Request, res: Response) => Promise<Response>;
    login: (req: Request, res: Response) => Promise<Response>;
    verifyGoogleAccount: (idToken: string) => Promise<TokenPayload>;
    loginWithGoogle: (req: Request, res: Response) => Promise<Response>;
    forgotPassword: (req: Request, res: Response) => Promise<Response>;
    resetPassword: (req: Request, res: Response) => Promise<Response>;
    resendOtp: (req: Request, res: Response) => Promise<Response>;
    logoutWithRedis: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: AuthenticationService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map