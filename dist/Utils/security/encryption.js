"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decrypt = exports.encrypt = void 0;
const node_crypto_1 = __importDefault(require("node:crypto"));
const config_service_1 = require("../../config/config.service");
const ALGORITHM = "aes-256-cbc";
const IV_LENGTH = 16;
const KEY = node_crypto_1.default
    .createHash("sha256")
    .update(config_service_1.ENCRYPTION_SECRET_KEY)
    .digest();
const encrypt = async (plainText) => {
    const iv = node_crypto_1.default.randomBytes(IV_LENGTH);
    const cipher = node_crypto_1.default.createCipheriv(ALGORITHM, KEY, iv);
    const encrypted = Buffer.concat([
        cipher.update(plainText, "utf8"),
        cipher.final(),
    ]);
    return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
};
exports.encrypt = encrypt;
const decrypt = async (cipherText) => {
    const [ivHex, encryptedHex] = cipherText.split(":");
    if (!ivHex || !encryptedHex) {
        throw new Error("Invalid encrypted value.");
    }
    const decipher = node_crypto_1.default.createDecipheriv(ALGORITHM, KEY, Buffer.from(ivHex, "hex"));
    const decrypted = Buffer.concat([
        decipher.update(Buffer.from(encryptedHex, "hex")),
        decipher.final(),
    ]);
    return decrypted.toString("utf8");
};
exports.decrypt = decrypt;
//# sourceMappingURL=encryption.js.map