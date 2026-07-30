import "server-only";
import crypto from "crypto";

const ALGORITHM_GCM = "aes-256-gcm";
const ALGORITHM_CBC = "aes-256-cbc";
const KEY = process.env.ENCRYPTION_KEY;

if (!KEY || KEY.length !== 64) {
  throw new Error("ENCRYPTION_KEY must be a 32-byte hex string (64 chars).");
}

const keyBuffer = Buffer.from(KEY, "hex");

/**
 * Encrypts plaintext using hardware-accelerated AES-256-GCM (Authenticated Encryption).
 * Returns: iv:authTag:encryptedHex
 */
export function encrypt(text) {
  const iv = crypto.randomBytes(12); // 96-bit IV optimal for GCM
  const cipher = crypto.createCipheriv(ALGORITHM_GCM, keyBuffer, iv);

  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  const authTag = cipher.getAuthTag().toString("hex");

  return `${iv.toString("hex")}:${authTag}:${encrypted}`;
}

/**
 * Decrypts AES-256-GCM payload (with backward compatibility fallback for legacy CBC payloads).
 */
export function decrypt(text) {
  if (!text || typeof text !== "string") return null;

  const parts = text.split(":");

  // GCM Payload (3 parts: iv, authTag, encrypted)
  if (parts.length === 3) {
    const iv = Buffer.from(parts[0], "hex");
    const authTag = Buffer.from(parts[1], "hex");
    const encryptedText = parts[2];

    const decipher = crypto.createDecipheriv(ALGORITHM_GCM, keyBuffer, iv);
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encryptedText, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  }

  // Legacy CBC Payload (2 parts: iv, encrypted)
  if (parts.length === 2) {
    const iv = Buffer.from(parts[0], "hex");
    const encryptedText = Buffer.from(parts[1], "hex");

    const decipher = crypto.createDecipheriv(ALGORITHM_CBC, keyBuffer, iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString("utf8");
  }

  throw new Error("Invalid encrypted payload format.");
}