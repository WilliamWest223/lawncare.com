import { NextResponse } from "next/server";
import { checkPassword, sessionToken, verifyToken, SESSION_MAX_AGE_SECONDS } from "@/lib/auth";

export async function GET(request) {
  const authed = verifyToken(request.cookies.get("llc_admin")?.value);
  return NextResponse.json({ authed });
}

export async function POST(request) {
  const { password } = await request.json().catch(() => ({}));
  if (!checkPassword(password)) {
    return NextResponse.json({ error: "Wrong password." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set("llc_admin", sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("llc_admin", "", { path: "/", maxAge: 0 });
  return res;
}
