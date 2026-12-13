import crypto from "crypto";

// No fallback: without ADMIN_PASSWORD set, the admin area refuses every login.
const PASSWORD = process.env.ADMIN_PASSWORD || "";
// Key for signing session tokens. Set ADMIN_SESSION_SECRET to a long random
// string; it falls back to the admin password so existing deployments keep working.
const SECRET = process.env.ADMIN_SESSION_SECRET || PASSWORD;

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

const sign = (payload) =>
  crypto.createHmac("sha256", SECRET).update(`llc-session:${payload}`).digest("hex");

const safeEqual = (a, b) => {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
};

// Token format: "<expiry unix seconds>.<hmac hex>"
export function sessionToken() {
  if (!SECRET) return null;
  const exp = String(Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS);
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(token) {
  if (!SECRET || typeof token !== "string") return false;
  const [exp, sig, ...rest] = token.split(".");
  if (!exp || !sig || rest.length || !/^\d+$/.test(exp)) return false;
  if (!safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Math.floor(Date.now() / 1000);
}

export function checkPassword(pw) {
  if (!PASSWORD || typeof pw !== "string") return false;
  // Hash both sides so the comparison is constant-time regardless of length.
  const h = (v) => crypto.createHash("sha256").update(v).digest();
  return crypto.timingSafeEqual(h(pw), h(PASSWORD));
}

export function isAuthed(request) {
  return verifyToken(request.cookies.get("llc_admin")?.value);
}
