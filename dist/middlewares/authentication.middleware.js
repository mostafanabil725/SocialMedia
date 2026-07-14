"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = exports.authentication = void 0;
const token_1 = require("../Utils/services/token");
const auth_enums_1 = require("../Utils/enums/auth.enums");
const error_response_1 = require("../Utils/response/error.response");
const authentication = (tokenType = auth_enums_1.TokenTypeEnum.ACCESS) => {
    return async (req, res, next) => {
        const tokenService = new token_1.TokenService();
        if (!req.headers.authorization) {
            throw new error_response_1.BadRequestException("Authorization header is required");
        }
        const { user, decoded } = await tokenService.decodedToken({
            authorization: req.headers.authorization,
            tokenType,
        }) || {};
        req.user = user;
        req.decoded = decoded;
        next();
    };
};
exports.authentication = authentication;
const authorization = ({ accessRoles = [] }) => {
    return async (req, res, next) => {
        if (!req.user) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        if (!accessRoles.includes(req.user.role)) {
            throw new error_response_1.BadRequestException("User is not authorized");
        }
        next();
    };
};
exports.authorization = authorization;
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
//# sourceMappingURL=authentication.middleware.js.map