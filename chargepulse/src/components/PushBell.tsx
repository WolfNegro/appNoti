"use client";
import { useEffect, useState } from "react";
import { messagingPromise } from "@/lib/firebase";
import { getToken, onMessage } from "firebase/messaging";

export default function PushBell() {
  const [status, setStatus] = useState<"idle"|"on"|"off"|"denied">("idle");

  async function enablePush() {
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") { setStatus("denied"); return; }
      const messaging = await messagingPromise;
      if (!messaging) { setStatus("off"); return; }
      const reg = await navigator.serviceWorker.register("/firebase-messaging-sw.js");
      const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY as string | undefined;
      const t = await getToken(messaging, { vapidKey, serviceWorkerRegistration: reg });
      if (t) {
        setStatus("on");
        try { await navigator.clipboard.writeText(t); } catch {}
        console.log("FCM token:", t);
        alert("✅ Notificaciones activadas. Token copiado al portapapeles (ver consola).");
      } else { setStatus("off"); }
    } catch (e) { console.error(e); setStatus("off"); }
  }

  useEffect(() => {
    messagingPromise.then(m => {
      if (!m) return;
      onMessage(m, (payload) => console.log("[FCM] foreground:", payload));
    });
  }, []);

  return (
    <button onClick={enablePush} className="btn-primary">
      {status === "on" ? "🔔 Activas" : "🔔 Activar notificaciones"}
    </button>
  );
}
