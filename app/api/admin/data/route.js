import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { readAll, updateStatus } from "@/lib/db";

export const dynamic = "force-dynamic";

// Must match STATUS_OPTIONS in app/admin/page.js.
const ALLOWED_STATUS = {
  quotes: ["new", "contacted", "done"],
  bookings: ["new", "confirmed", "completed", "cancelled"],
  messages: ["new", "contacted", "done"],
};

const unauthorized = () => NextResponse.json({ error: "Unauthorized." }, { status: 401 });

export async function GET(request) {
  if (!isAuthed(request)) return unauthorized();
  const [quotes, bookings, messages] = await Promise.all([
    readAll("quotes"),
    readAll("bookings"),
    readAll("messages"),
  ]);
  return NextResponse.json({ quotes, bookings, messages });
}

export async function PATCH(request) {
  if (!isAuthed(request)) return unauthorized();
  const { collection, id, status } = (await request.json().catch(() => null)) || {};
  if (!Object.hasOwn(ALLOWED_STATUS, collection) || typeof id !== "string" ||
      !ALLOWED_STATUS[collection].includes(status)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const item = await updateStatus(collection, id, status);
  if (!item) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ ok: true, item });
}
