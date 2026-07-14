import jwt, { JwtPayload } from "jsonwebtoken";
import { SignatureEnum, TokenTypeEnum } from "../enums/auth.enums";
import { UserDocument } from "../../DB/models/user.model";
export interface CustomJwtPayload extends JwtPayload {
    id: string;
    jti: string;
}
export declare class TokenService {
    private readonly _userRepo;
    constructor();
    sign: (payload: string | object, secret: string, options?: jwt.SignOptions) => Promise<string>;
    verify: (token: string, secret: string) => Promise<CustomJwtPayload>;
    getSignature: ({ signatureLevel }: {
        signatureLevel?: SignatureEnum | undefined;
    }) => {
        accessSignature: string;
        refreshSignature: string;
    };
    getNewLoginCredentials: (user: {
        id: string;
        role: string;
    }) => Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    decodedToken: ({ authorization, tokenType }: {
        authorization: string;
        tokenType?: TokenTypeEnum;
    }) => Promise<{
        user: UserDocument;
        decoded: CustomJwtPayload;
    }>;
}
//# sourceMappingURL=token.d.ts.map