import { NextFunction, Request, RequestHandler, Response } from "express";
import { ZodType } from "zod";
import { BadRequestException } from "../Utils/response/error.response";

type RequestKey = "body" | "params" | "query";

type SchemaType = Partial<Record<RequestKey, ZodType>>;

const validationMiddleware = (schema: SchemaType): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const validationErrors = [];

    for (const key of Object.keys(schema) as RequestKey[]) {
      const validator = schema[key];

      if (!validator) continue;

      const result = validator.safeParse(req[key]);

      if (!result.success) {
        validationErrors.push({
          field: key,
          errors: result.error.issues,
        });
        continue;
      }

      Object.defineProperty(req, key, {
        value: result.data,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }

    if (validationErrors.length > 0) {
     throw new BadRequestException("Validation Error", { cause: validationErrors });
    } 

    next();
  };
};

export default validationMiddleware;




















// import { NextFunction, Request, Response } from "express"
// import {ZodType} from "zod"
    
// type KeyReqType = keyof Request;
// type SchemaType = Partial<Record<KeyReqType, ZodType>>;
// const validationMiddleware = (schema: SchemaType) => {
//     return (req: Request, res: Response, next: NextFunction) => {
//     const validationErrors : any = []
//     for(const key of Object.keys(schema)as KeyReqType[]){
//         if(!schema[key])continue;

//         const validationResult = schema[key].safeParse(req[key as KeyReqType]);
//         if(!validationResult.success){
//             validationErrors.push({
//                  field: key,
//                  errors: validationResult.error.errors});
//         } 
//     }
//     if(validationErrors.length > 0){
//         return res.status(400).json({ errors: validationErrors });
//     }
//     next();
// }
// }