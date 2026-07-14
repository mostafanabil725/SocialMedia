import { NextFunction, Request, Response } from "express";
import { CustomJwtPayload, TokenService } from "../Utils/services/token";
import { RoleEnum, TokenTypeEnum } from "../Utils/enums/auth.enums";
import { UserDocument } from "../DB/models/user.model";
import { BadRequestException } from "../Utils/response/error.response";

export const authentication = (tokenType: TokenTypeEnum = TokenTypeEnum.ACCESS) => {
    return async (req: Request, res: Response, next: NextFunction)=> {
        const tokenService = new TokenService();
        if(!req.headers.authorization){
            throw new BadRequestException("Authorization header is required");
        }
        const { user, decoded } = await tokenService.decodedToken({
            authorization: req.headers.authorization as string,
            tokenType,
        }) || {};
        req.user = user;
        req.decoded = decoded;
        next();

    }
}
export const authorization = ({accessRoles = []} : { accessRoles?: RoleEnum[]}) => {
   return async (req: Request, res: Response, next: NextFunction) => {
       if(!req.user){
        throw new BadRequestException("User is not authenticated");
       }
       if(!accessRoles.includes(req.user.role)){
        throw new BadRequestException("User is not authorized");
       }
       next();
   }
}


























// const tokenService = new TokenService();

// declare global {
//   namespace Express {
//     interface Request {
//       user?: any;
//       decoded?: any;
//     }
//   }
// }

// export const authentication = (
//   tokenType: TokenTypeEnum = TokenTypeEnum.ACCESS
// ) => {
//   return async (
//     req: Request,
//     res: Response,
//     next: NextFunction
//   ): Promise<void> => {
//     try {
//       const authorization = req.headers.authorization;

//       const { user, decoded } = await tokenService.decodedToken({
//         authorization: authorization as string,
//         tokenType,
//       });

//       req.user = user;
//       req.decoded = decoded;

//       next();
//     } catch (error) {
//       next(error);
//     }
//   };
// };