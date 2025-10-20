import { NextResponse } from "next/server";
import { fetchTransactions } from "@/lib/meta";

// Cache simple en disco (dev). En prod usar DB.
const CACHE_PATH = "/tmp/chargepulse_last_txn.json";

async function readCache() {
  try { const buf = await (await import("node:fs/promises")).readFile(CACHE_PATH, "utf8"); return JSON.parse(buf); }
  catch { return { lastId: null }; }
}
async function writeCache(lastId: string|null) {
  const fs = await import("node:fs/promises");
  await fs.writeFile(CACHE_PATH, JSON.stringify({ lastId }), "utf8");
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { pushToken } = body || {};
    const tx = await fetchTransactions();
    const latest = tx.data?.[0]?.id || null;

    const cache = await readCache();
    const isNew = latest && latest !== cache.lastId;

    if (isNew && pushToken) {
      // Dispara push local usando nuestro endpoint /api/push
      await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/push`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: pushToken,
          title: "Nuevo cobro de Meta",
          body: "Se detectó un nuevo cargo en tu cuenta publicitaria.",
          data: { txn_id: latest }
        })
      }).catch(()=>{});
    }

    await writeCache(latest);
    return NextResponse.json({ ok: true, latest, isNew, count: tx.data?.length || 0 });
  } catch (e:any) {
    return NextResponse.json({ ok:false, error: e?.message || "error" }, { status: 500 });
  }
}
