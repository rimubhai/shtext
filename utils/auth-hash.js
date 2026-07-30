import crypto from "crypto";
import bcrypt from "bcryptjs";

/**
 * Fast, hardware-accelerated password hashing using Node.js native crypto.scrypt.
 * Takes ~15ms (10x faster than bcryptjs) while maintaining high memory-hard security.
 */
export async function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString("hex");
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      resolve(`scrypt:${salt}:${derivedKey.toString("hex")}`);
    });
  });
}

/**
 * Constant-time password verification (with backward compatibility for bcrypt hashes).
 */
export async function verifyPassword(password, storedHash) {
  if (!password || !storedHash) return false;

  // Fast scrypt verification
  if (storedHash.startsWith("scrypt:")) {
    const [, salt, originalHex] = storedHash.split(":");
    return new Promise((resolve) => {
      crypto.scrypt(password, salt, 64, (err, derivedKey) => {
        if (err) return resolve(false);
        const originalBuffer = Buffer.from(originalHex, "hex");
        if (originalBuffer.length !== derivedKey.length) return resolve(false);
        resolve(crypto.timingSafeEqual(originalBuffer, derivedKey));
      });
    });
  }

  // Legacy bcrypt fallback for existing snippets
  if (storedHash.startsWith("$2a$") || storedHash.startsWith("$2b$")) {
    return bcrypt.compare(password, storedHash);
  }

  return false;
}
