"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = exports.ServiceUnavailableException = exports.InternalServerErrorException = exports.TooManyRequestsException = exports.UnprocessableEntityException = exports.ConflictException = exports.ForbiddenException = exports.UnauthorizedException = exports.NotFoundException = exports.BadRequestException = exports.ApplicationError = void 0;
class ApplicationError extends Error {
    statusCode;
    constructor(message, options, statusCode = 500) {
        super(message, options);
        this.statusCode = statusCode;
        this.name = this.constructor.name;
    }
}
exports.ApplicationError = ApplicationError;
class BadRequestException extends ApplicationError {
    constructor(message, options) {
        super(message, options, 400);
    }
}
exports.BadRequestException = BadRequestException;
class NotFoundException extends ApplicationError {
    constructor(message, options) {
        super(message, options, 404);
    }
}
exports.NotFoundException = NotFoundException;
class UnauthorizedException extends ApplicationError {
    constructor(message = "Unauthorized", options) {
        super(message, options, 401);
    }
}
exports.UnauthorizedException = UnauthorizedException;
class ForbiddenException extends ApplicationError {
    constructor(message = "Forbidden", options) {
        super(message, options, 403);
    }
}
exports.ForbiddenException = ForbiddenException;
class ConflictException extends ApplicationError {
    constructor(message = "Conflict", options) {
        super(message, options, 409);
    }
}
exports.ConflictException = ConflictException;
class UnprocessableEntityException extends ApplicationError {
    constructor(message = "Unprocessable Entity", options) {
        super(message, options, 422);
    }
}
exports.UnprocessableEntityException = UnprocessableEntityException;
class TooManyRequestsException extends ApplicationError {
    constructor(message = "Too Many Requests", options) {
        super(message, options, 429);
    }
}
exports.TooManyRequestsException = TooManyRequestsException;
class InternalServerErrorException extends ApplicationError {
    constructor(message = "Internal Server Error", options) {
        super(message, options, 500);
    }
}
exports.InternalServerErrorException = InternalServerErrorException;
class ServiceUnavailableException extends ApplicationError {
    constructor(message = "Service Unavailable", options) {
        super(message, options, 503);
    }
}
exports.ServiceUnavailableException = ServiceUnavailableException;
const globalErrorHandler = (err, req, res, next) => {
    return res
        .status(err.statusCode || 500)
        .json({
        success: false,
        message: err.message || "Internal Server Error",
        stack: err.stack || null,
        cause: err.cause || null,
    });
};
exports.globalErrorHandler = globalErrorHandler;
//# sourceMappingURL=error.response.js.map