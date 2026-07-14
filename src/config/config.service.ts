import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve("./src/config/.env.dev") });
function getEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable not found: ${key}`);
  }
  return value;
}

function getEnvOptional(key: string): string | undefined {
  return process.env[key];
}

export const PORT = getEnv("PORT");
export const DB_URI = getEnv("DB_URI");
export const SALT = parseInt(getEnv("SALT"), 10);
export const ENCRYPTION_SECRET_KEY = getEnv("ENCRYPTION_SECRET_KEY");
export const REDIS_URI = getEnv("REDIS_URI");

export const USER_ACCESS_SECRET_KEY = getEnv("TOKEN_SECRET_KEY"); 
export const USER_REFRESH_SECRET_KEY = getEnv("TOKEN_REFRESH_KEY");

export const ADMIN_ACCESS_SECRET_KEY = getEnv("ADMIN_TOKEN_SECRET_KEY");
export const ADMIN_REFRESH_SECRET_KEY = getEnv("ADMIN_TOKEN_REFRESH_KEY");

export const ACCESS_TOKEN_EXPIRES = parseInt(getEnv("ACCESS_TOKEN_EXPIRES"), 10);
export const REFRESH_TOKEN_EXPIRES = parseInt(getEnv("REFRESH_TOKEN_EXPIRES"), 10);

export const OTP_EXPIRES = parseInt(getEnv("OTP_EXPIRES"), 10);
export const OTP_RESEND_MAX = parseInt(getEnv("OTP_RESEND_MAX"), 10);

export const GOOGLE_CLIENT_ID = getEnv("GOOGLE_CLIENT_ID");
export const USER_EMAIL = getEnv("USER_EMAIL");
export const USER_PASSWORD = getEnv("USER_PASSWORD");
export const EMAIL_SERVICE = getEnvOptional("EMAIL_SERVICE");
export const EMAIL_HOST = getEnvOptional("EMAIL_HOST");
export const EMAIL_PORT = parseInt(getEnvOptional("EMAIL_PORT") ?? "465", 10);
export const EMAIL_SECURE = getEnvOptional("EMAIL_SECURE") === "true";
export const EMAIL_FROM_NAME = getEnvOptional("EMAIL_FROM_NAME") ?? "Mostafa Nabil";
export const EMAIL_FROM_ADDRESS = getEnvOptional("EMAIL_FROM_ADDRESS") ?? USER_EMAIL;
export const WHITE_LIST = getEnv("WHITE_LIST").split(",");

