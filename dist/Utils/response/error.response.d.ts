import { NextFunction, Response, Request } from "express";
export interface IError extends Error {
    statusCode: number;
}
export declare class ApplicationError extends Error {
    statusCode: number;
    constructor(message: string, options?: ErrorOptions, statusCode?: number);
}
export declare class BadRequestException extends ApplicationError {
    constructor(message: string, options?: ErrorOptions);
}
export declare class NotFoundException extends ApplicationError {
    constructor(message: string, options?: ErrorOptions);
}
export declare class UnauthorizedException extends ApplicationError {
    constructor(message?: string, options?: ErrorOptions);
}
export declare class ForbiddenException extends ApplicationError {
    constructor(message?: string, options?: ErrorOptions);
}
export declare class ConflictException extends ApplicationError {
    constructor(message?: string, options?: ErrorOptions);
}
export declare class UnprocessableEntityException extends ApplicationError {
    constructor(message?: string, options?: ErrorOptions);
}
export declare class TooManyRequestsException extends ApplicationError {
    constructor(message?: string, options?: ErrorOptions);
}
export declare class InternalServerErrorException extends ApplicationError {
    constructor(message?: string, options?: ErrorOptions);
}
export declare class ServiceUnavailableException extends ApplicationError {
    constructor(message?: string, options?: ErrorOptions);
}
export declare const globalErrorHandler: (err: IError, req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>>;
//# sourceMappingURL=error.response.d.ts.map