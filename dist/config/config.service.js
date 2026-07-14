"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WHITE_LIST = exports.EMAIL_FROM_ADDRESS = exports.EMAIL_FROM_NAME = exports.EMAIL_SECURE = exports.EMAIL_PORT = exports.EMAIL_HOST = exports.EMAIL_SERVICE = exports.USER_PASSWORD = exports.USER_EMAIL = exports.GOOGLE_CLIENT_ID = exports.OTP_RESEND_MAX = exports.OTP_EXPIRES = exports.REFRESH_TOKEN_EXPIRES = exports.ACCESS_TOKEN_EXPIRES = exports.ADMIN_REFRESH_SECRET_KEY = exports.ADMIN_ACCESS_SECRET_KEY = exports.USER_REFRESH_SECRET_KEY = exports.USER_ACCESS_SECRET_KEY = exports.REDIS_URI = exports.ENCRYPTION_SECRET_KEY = exports.SALT = exports.DB_URI = exports.PORT = void 0;
const node_path_1 = __importDefault(require("node:path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: node_path_1.default.resolve("./src/config/.env.dev") });
function getEnv(key) {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable not found: ${key}`);
    }
    return value;
}
function getEnvOptional(key) {
    return process.env[key];
}
exports.PORT = getEnv("PORT");
exports.DB_URI = getEnv("DB_URI");
exports.SALT = parseInt(getEnv("SALT"), 10);
exports.ENCRYPTION_SECRET_KEY = getEnv("ENCRYPTION_SECRET_KEY");
exports.REDIS_URI = getEnv("REDIS_URI");
exports.USER_ACCESS_SECRET_KEY = getEnv("TOKEN_SECRET_KEY");
exports.USER_REFRESH_SECRET_KEY = getEnv("TOKEN_REFRESH_KEY");
exports.ADMIN_ACCESS_SECRET_KEY = getEnv("ADMIN_TOKEN_SECRET_KEY");
exports.ADMIN_REFRESH_SECRET_KEY = getEnv("ADMIN_TOKEN_REFRESH_KEY");
exports.ACCESS_TOKEN_EXPIRES = parseInt(getEnv("ACCESS_TOKEN_EXPIRES"), 10);
exports.REFRESH_TOKEN_EXPIRES = parseInt(getEnv("REFRESH_TOKEN_EXPIRES"), 10);
exports.OTP_EXPIRES = parseInt(getEnv("OTP_EXPIRES"), 10);
exports.OTP_RESEND_MAX = parseInt(getEnv("OTP_RESEND_MAX"), 10);
exports.GOOGLE_CLIENT_ID = getEnv("GOOGLE_CLIENT_ID");
exports.USER_EMAIL = getEnv("USER_EMAIL");
exports.USER_PASSWORD = getEnv("USER_PASSWORD");
exports.EMAIL_SERVICE = getEnvOptional("EMAIL_SERVICE");
exports.EMAIL_HOST = getEnvOptional("EMAIL_HOST");
exports.EMAIL_PORT = parseInt(getEnvOptional("EMAIL_PORT") ?? "465", 10);
exports.EMAIL_SECURE = getEnvOptional("EMAIL_SECURE") === "true";
exports.EMAIL_FROM_NAME = getEnvOptional("EMAIL_FROM_NAME") ?? "Mostafa Nabil";
exports.EMAIL_FROM_ADDRESS = getEnvOptional("EMAIL_FROM_ADDRESS") ?? exports.USER_EMAIL;
exports.WHITE_LIST = getEnv("WHITE_LIST").split(",");
//# sourceMappingURL=config.service.js.map