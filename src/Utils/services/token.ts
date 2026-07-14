import jwt, { JwtPayload } from "jsonwebtoken";
import { SignatureEnum, TokenTypeEnum } from "../enums/auth.enums";
import { ADMIN_REFRESH_SECRET_KEY,
         ADMIN_ACCESS_SECRET_KEY,
         USER_REFRESH_SECRET_KEY, 
         USER_ACCESS_SECRET_KEY, 
         ACCESS_TOKEN_EXPIRES,
         REFRESH_TOKEN_EXPIRES} from "../../config/config.service";
import { v4 as uuid } from "uuid";       
import { BadRequestException } from "../response/error.response";
import { UserRepository } from "../../DB/repositories/user.repo";
import UserModel, { UserDocument } from "../../DB/models/user.model";
import { isTokenRevoked } from "../../DB/redis.service";


export interface CustomJwtPayload extends JwtPayload{
    id:string,
    jti:string
}

export class TokenService {
    private readonly _userRepo = new UserRepository(UserModel)
    constructor(){}
 sign = async (payload: string | object , secret: string, options?: jwt.SignOptions): Promise<string> => {
    return jwt.sign(payload, secret, options);
 }
 verify = async (token: string, secret: string): Promise<CustomJwtPayload> => {
    return jwt.verify(token, secret) as CustomJwtPayload;
 }
getSignature = ({ signatureLevel = SignatureEnum.USER}) => {
let signature: {
  accessSignature: string;
  refreshSignature: string;
} = {
  accessSignature: "",
  refreshSignature: "",
};
  switch (signatureLevel) { 
    case SignatureEnum.USER:
      signature.accessSignature = USER_ACCESS_SECRET_KEY as string;
      signature.refreshSignature = USER_REFRESH_SECRET_KEY as string;
      break;
    case SignatureEnum.ADMIN:
      signature.accessSignature = ADMIN_ACCESS_SECRET_KEY as string;
      signature.refreshSignature = ADMIN_REFRESH_SECRET_KEY as string;
      break;
  }
  return signature;
}
getNewLoginCredentials = async (
  user: {
    id: string;
    role: string;
  }
) => {
  const signatureLevel =
    user.role === "ADMIN" ? SignatureEnum.ADMIN : SignatureEnum.USER;

  const { accessSignature, refreshSignature } = this.getSignature({
    signatureLevel,
  });

  const jwtId = uuid();

  const payload = {
    jti: jwtId,
    id: user.id,
  };

  const accessToken = await this.sign(payload, accessSignature, {
    expiresIn: Number(ACCESS_TOKEN_EXPIRES),
  });

  const refreshToken = await this.sign(payload, refreshSignature, {
    expiresIn: Number(REFRESH_TOKEN_EXPIRES),
  });

  return {
    accessToken,
    refreshToken,
  };
};
decodedToken = async ({authorization, tokenType = TokenTypeEnum.ACCESS } 
    : {authorization : string , tokenType? : TokenTypeEnum}
) : Promise<{user : UserDocument , decoded : CustomJwtPayload}> => {
 if(!authorization){
    throw new BadRequestException("Authorization header is missing")
 }
 const [scheme , token] = authorization.split(" ") || [];
 if(!scheme || !token || scheme.toLowerCase() !== "bearer"){
    throw new BadRequestException("Invalid Token Format")
 }
 let decoded = await this.verify(token, USER_ACCESS_SECRET_KEY as string).catch(() => null);
 let signatureLevel = SignatureEnum.USER;

 if (!decoded) {
   decoded = await this.verify(token, ADMIN_ACCESS_SECRET_KEY as string).catch(() => null);
   signatureLevel = SignatureEnum.ADMIN;
 }

 if (!decoded) {
   throw new BadRequestException("Invalid or expired token");
 }

 if (tokenType === TokenTypeEnum.REFRESH) {
   const signature = this.getSignature({ signatureLevel });
   decoded = await this.verify(token, signature.refreshSignature);
 }

  const isRevoked = await isTokenRevoked({
    userId: decoded.id,
    jti: decoded.jti,
    tokenType,
  });

  if (isRevoked) {
    throw new BadRequestException("Token has been revoked")
  }

  const user = await this._userRepo.findById({id : decoded.id})
  if(!user){
    throw new BadRequestException("User not registered")
  }
  return {
    user,
    decoded
  }
  
}



}
 
