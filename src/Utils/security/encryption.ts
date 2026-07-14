import crypto from "node:crypto";
import { ENCRYPTION_SECRET_KEY } from "../../config/config.service";

const ALGORITHM = "aes-256-cbc";
const IV_LENGTH = 16;

const KEY = crypto
  .createHash("sha256")
  .update(ENCRYPTION_SECRET_KEY)
  .digest();

export const encrypt = async (plainText: string): Promise<string> => {
  const iv = crypto.randomBytes(IV_LENGTH);

  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);

  const encrypted = Buffer.concat([
    cipher.update(plainText, "utf8"),
    cipher.final(),
  ]);

  return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
};

export const decrypt = async (cipherText: string): Promise<string> => {
  const [ivHex, encryptedHex] = cipherText.split(":");

  if (!ivHex || !encryptedHex) {
    throw new Error("Invalid encrypted value.");
  }

  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    KEY,
    Buffer.from(ivHex, "hex")
  );

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, "hex")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
};