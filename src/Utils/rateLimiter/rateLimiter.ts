import rateLimit, {
  RateLimitRequestHandler,
  Options,
} from 'express-rate-limit';
import { Request, Response, NextFunction } from 'express';

const blockedIPs: Set<string> = new Set();

export const rateLimiterMiddleware: RateLimitRequestHandler = rateLimit({
  windowMs: 3 * 60 * 1000,
  max: 10,
  message: 'Too many requests , please try again later',
  standardHeaders: true,
  legacyHeaders: false,

  keyGenerator: (req: Request): string => {
    return req.ip || req.socket.remoteAddress || 'unknown';
  },

  handler: (
    req: Request,
    res: Response,
    _next: NextFunction,
    options: Options
  ): void => {
    const clientIP: string =
      req.ip || req.socket.remoteAddress || 'unknown';

    blockedIPs.add(clientIP);

    setTimeout(() => {
      blockedIPs.delete(clientIP);
    }, 3 * 60 * 1000);

    res.status(options.statusCode || 429).json({
      success: false,
      message: options.message,
    });
  },

  skip: (_req: Request): boolean => {
    return false;
  },
});

export const checkBlockedIP = (
  req: Request,
  res: Response,
  next: NextFunction
): Response | void => {
  const clientIP: string =
    req.ip || req.socket.remoteAddress || 'unknown';

  if (blockedIPs.has(clientIP)) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests , please try again later',
    });
  }

  next();
};

export const getBlockedIPs = (): string[] => {
  return Array.from(blockedIPs);
};

export const blockIP = (ip: string): void => {
  blockedIPs.add(ip);

  setTimeout(() => {
    blockedIPs.delete(ip);
  }, 3 * 60 * 1000);
};

export const unblockIP = (ip: string): void => {
  blockedIPs.delete(ip);
};