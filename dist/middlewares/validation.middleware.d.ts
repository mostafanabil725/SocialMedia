import { RequestHandler } from "express";
import { ZodType } from "zod";
type RequestKey = "body" | "params" | "query";
type SchemaType = Partial<Record<RequestKey, ZodType>>;
declare const validationMiddleware: (schema: SchemaType) => RequestHandler;
export default validationMiddleware;
//# sourceMappingURL=validation.middleware.d.ts.map