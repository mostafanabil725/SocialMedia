import { NextFunction , Response , Request } from "express";


export interface IError extends Error {
    statusCode: number;
}
export class ApplicationError extends Error {
    constructor(
         message: string,
         options?: ErrorOptions ,
         public statusCode: number = 500
        ) 
    {
        super(message, options);
        this.name = this.constructor.name;
    }
}
export class BadRequestException extends ApplicationError {
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 400);
    }
}
export class NotFoundException extends ApplicationError {
    constructor(message: string, options?: ErrorOptions) {
        super(message, options, 404);
    }
}
export class UnauthorizedException extends ApplicationError {
    constructor(message = "Unauthorized", options?: ErrorOptions) {
        super(message, options, 401);
    }
}
export class ForbiddenException extends ApplicationError {
    constructor(message = "Forbidden", options?: ErrorOptions) {
        super(message, options, 403);
    }
}
export class ConflictException extends ApplicationError {
    constructor(message = "Conflict", options?: ErrorOptions) {
        super(message, options, 409);
    }
}
export class UnprocessableEntityException extends ApplicationError {
    constructor(message = "Unprocessable Entity", options?: ErrorOptions) {
        super(message, options, 422);
    }
}
export class TooManyRequestsException extends ApplicationError {
    constructor(message = "Too Many Requests", options?: ErrorOptions) {
        super(message, options, 429);
    }
}
export class InternalServerErrorException extends ApplicationError {
    constructor(
        message = "Internal Server Error",
        options?: ErrorOptions
    ) {
        super(message, options, 500);
    }
}
export class ServiceUnavailableException extends ApplicationError {
    constructor(
        message = "Service Unavailable",
        options?: ErrorOptions
    ) {
        super(message, options, 503);
    }
}
export const globalErrorHandler = (
    err: IError,
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    return res
    .status(err.statusCode || 500)
    .json({
        success: false,
        message: err.message || "Internal Server Error",
        stack: err.stack || null,
        cause: err.cause || null,
    });
}
