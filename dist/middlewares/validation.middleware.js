"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../Utils/response/error.response");
const validationMiddleware = (schema) => {
    return (req, res, next) => {
        const validationErrors = [];
        for (const key of Object.keys(schema)) {
            const validator = schema[key];
            if (!validator)
                continue;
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
            throw new error_response_1.BadRequestException("Validation Error", { cause: validationErrors });
        }
        next();
    };
};
exports.default = validationMiddleware;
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
//# sourceMappingURL=validation.middleware.js.map