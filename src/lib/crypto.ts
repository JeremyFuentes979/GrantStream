/**
 * Encryption helpers for sensitive data at rest.
 * Uses AES-256-GCM via the Web Crypto API (available in Bun/Node 20+).
 *
 * All sensitive data (org profiles, past applications, financial details,
 * grant strategy) must be encrypted before storage.
 */

const ALGORITHM = "AES-GCM";
const KEY_LENGTH = 256;
const IV_LENGTH = 12; // 96-bit IV for GCM

let cachedKey: CryptoKey | null = null;

/**
 * Get or derive the encryption key from the session secret.
 * In production, this should come from an env var like ENCRYPTION_KEY (hex-encoded 32 bytes).
 */
async function getKey(): Promise<CryptoKey> {
  if (cachedKey) return cachedKey;

  const secret =
    process.env.ENCRYPTION_KEY ||
    (process.env.SESSION_SECRET || "grantstream-dev-secret-change-in-production").padEnd(32, "x").slice(0, 32);

  const keyData = new TextEncoder().encode(secret);
  const hash = await crypto.subtle.digest("SHA-256", keyData);

  cachedKey = await crypto.subtle.importKey("raw", hash, { name: ALGORITHM }, false, ["encrypt", "decrypt"]);
  return cachedKey;
}

/**
 * Encrypt a plaintext string. Returns base64-encoded ciphertext with the IV prepended.
 * Format: base64(iv + ciphertext + authTag)
 */
export async function encrypt(plaintext: string): Promise<string> {
  const key = await getKey();
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const encoded = new TextEncoder().encode(plaintext);

  const encrypted = await crypto.subtle.encrypt({ name: ALGORITHM, iv }, key, encoded);

  // Combine IV + ciphertext (auth tag is appended by GCM)
  const combined = new Uint8Array(iv.length + encrypted.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(encrypted), iv.length);

  return Buffer.from(combined.buffer).toString("base64");
}

/**
 * Decrypt a string that was encrypted with encrypt().
 */
export async function decrypt(ciphertextB64: string): Promise<string> {
  const key = await getKey();
  const combined = Buffer.from(ciphertextB64, "base64");
  const iv = combined.slice(0, IV_LENGTH);
  const data = combined.slice(IV_LENGTH);

  const decrypted = await crypto.subtle.decrypt({ name: ALGORITHM, iv }, key, data);
  return new TextDecoder().decode(decrypted);
}

/**
 * Hash a password using PBKDF2 + SHA-256 with a random salt.
 * Returns "salt:hash" format (both hex-encoded).
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);

  const hash = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 100_000, hash: "SHA-256" },
    passwordKey,
    256,
  );

  const saltHex = Buffer.from(salt).toString("hex");
  const hashHex = Buffer.from(hash).toString("hex");
  return `${saltHex}:${hashHex}`;
}

/**
 * Verify a password against a hash produced by hashPassword().
 */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [saltHex, hashHex] = stored.split(":");
  if (!saltHex || !hashHex) return false;

  const salt = Buffer.from(saltHex, "hex");
  const passwordKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);

  const hash = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 100_000, hash: "SHA-256" },
    passwordKey,
    256,
  );

  const computedHex = Buffer.from(hash).toString("hex");
  return computedHex === hashHex;
}