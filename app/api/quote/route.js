import { NextResponse } from "next/server";
import { insert } from "@/lib/db";
import { SERVICES, FREQUENCIES, estimateTotal } from "@/lib/services";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, address, services, frequency } = body;
    const lawnSize = Number(body.lawnSize);
    if (!name || !email || !lawnSize || !services?.length) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }
    const validServices =
      Array.isArray(services) && services.every((id) => SERVICES.some((s) => s.id === id));
    const validFrequency = !frequency || FREQUENCIES.some((f) => f.id === frequency);
    if (!Number.isFinite(lawnSize) || lawnSize < 1000 || lawnSize > 40000 || !validServices || !validFrequency) {
      return NextResponse.json({ error: "Invalid quote details." }, { status: 400 });
    }
    // Never trust the client's number: recompute from the shared pricing table.
    const estimate = estimateTotal(lawnSize, [...new Set(services)], frequency || "one-time");
    const entry = await insert("quotes", {
      name, email, phone: phone || "", address: address || "",
      lawnSize, services, frequency: frequency || "one-time", estimate,
    });
    return NextResponse.json({ ok: true, id: entry.id, estimate });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
