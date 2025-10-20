import { NextResponse } from "next/server";
import { fetchTransactions } from "@/lib/meta";

export async function GET() {
  try {
    const json = await fetchTransactions();
    return NextResponse.json({ ok: true, ...json }, { status: 200 });
  } catch (e:any) {
    return NextResponse.json({ ok: false, error: e?.message || "error" }, { status: 500 });
  }
}
