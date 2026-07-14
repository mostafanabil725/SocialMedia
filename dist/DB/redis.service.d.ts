import { TokenTypeEnum } from "../Utils/enums/auth.enums";
import { Types } from "mongoose";
export type RedisValue = string | number | boolean | object;
export declare const revokeTokenKeyPrefix: ({ userId }: {
    userId: string | number;
}) => string;
export declare const revokeAllDevicesKey: ({ userId }: {
    userId: string | number;
}) => string;
export declare const revokeTokenKey: ({ userId, jti, tokenType, }: {
    userId: string | number;
    jti: string;
    tokenType?: TokenTypeEnum;
}) => string;
export declare const set: ({ key, value, ttl, }: {
    key: string;
    value: RedisValue;
    ttl?: number;
}) => Promise<boolean>;
export declare const get: <T = unknown>({ key, parse, }: {
    key: string;
    parse?: boolean;
}) => Promise<T | string | null>;
export declare const update: ({ key, value, ttl, }: {
    key: string;
    value: RedisValue;
    ttl?: number;
}) => Promise<boolean | null>;
export declare const del: ({ key, }: {
    key: string | string[];
}) => Promise<number>;
export declare const expire: ({ key, ttl, }: {
    key: string;
    ttl: number;
}) => Promise<number>;
export declare const ttl: ({ key, }: {
    key: string;
}) => Promise<number>;
export declare const keys: ({ pattern, }: {
    pattern?: string;
}) => Promise<string[]>;
export declare const revokeToken: ({ userId, jti, ttl, tokenType, }: {
    userId: string | number;
    jti: string;
    ttl?: number;
    tokenType?: TokenTypeEnum;
}) => Promise<boolean>;
export declare const revokeAllUserTokens: ({ userId, ttl, }: {
    userId: string | number;
    ttl?: number;
}) => Promise<boolean>;
export declare const isTokenRevoked: ({ userId, jti, tokenType, }: {
    userId: string | number;
    jti?: string;
    tokenType?: TokenTypeEnum;
}) => Promise<boolean>;
export declare const FCMKey: (userId: string | Types.ObjectId) => string;
export declare const addFCMToken: ({ userId, token, }: {
    userId: Types.ObjectId | string;
    token: string;
}) => Promise<number>;
export declare const getFCMTokens: ({ userId, }: {
    userId: string | Types.ObjectId;
}) => Promise<string[]>;
export declare const removeFCMToken: ({ userId, token, }: {
    userId: string | Types.ObjectId;
    token: string;
}) => Promise<number>;
export declare const clearFCMTokens: ({ userId, }: {
    userId: string | Types.ObjectId;
}) => Promise<number>;
export declare const hasFCMToken: ({ userId, token, }: {
    userId: string | Types.ObjectId;
    token: string;
}) => Promise<boolean>;
//# sourceMappingURL=redis.service.d.ts.map