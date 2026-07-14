import { RateLimitRequestHandler } from 'express-rate-limit';
import { Request, Response, NextFunction } from 'express';
export declare const rateLimiterMiddleware: RateLimitRequestHandler;
export declare const checkBlockedIP: (req: Request, res: Response, next: NextFunction) => Response | void;
export declare const getBlockedIPs: () => string[];
export declare const blockIP: (ip: string) => void;
export declare const unblockIP: (ip: string) => void;
//# sourceMappingURL=rateLimiter.d.ts.map