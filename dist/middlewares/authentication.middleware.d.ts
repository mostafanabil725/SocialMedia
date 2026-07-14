import { NextFunction, Request, Response } from "express";
import { RoleEnum, TokenTypeEnum } from "../Utils/enums/auth.enums";
export declare const authentication: (tokenType?: TokenTypeEnum) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const authorization: ({ accessRoles }: {
    accessRoles?: RoleEnum[];
}) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=authentication.middleware.d.ts.map