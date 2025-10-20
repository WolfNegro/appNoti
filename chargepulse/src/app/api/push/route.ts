import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { token, title = "ChargePulse", body = "Nuevo cobro detectado", data = {} } = await req.json();
    if (!token) return NextResponse.json({ ok:false, error:"token requerido" }, { status:400 });
    const serverKey = process.env.FIREBASE_SERVER_KEY;
    if (!serverKey) return NextResponse.json({ ok:false, error:"FIREBASE_SERVER_KEY faltante" }, { status:500 });

    const res = await fetch("https://fcm.googleapis.com/fcm/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `key=${serverKey}`
      },
      body: JSON.stringify({
        to: token,
        notification: { title, body, icon: "/icons/icon-192.png" },
        data,
        priority: "high"
      })
    });

    const json = await res.json();
    return NextResponse.json({ ok: res.ok, fcm: json }, { status: res.ok ? 200 : 500 });
  } catch (e:any) {
    return NextResponse.json({ ok:false, error: e?.message || "error" }, { status:500 });
  }
}
