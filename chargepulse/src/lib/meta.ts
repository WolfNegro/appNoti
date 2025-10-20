export function normalizeActId(raw?: string) {
  const id = (raw || "").trim();
  if (!id) return "";
  return id.startsWith("act_") ? id : `act_${id}`;
}

export async function fetchTransactions() {
  const ver = process.env.META_GRAPH_VERSION || "v21.0";
  const token = process.env.FB_ACCESS_TOKEN as string | undefined;
  const accRaw = process.env.FB_AD_ACCOUNT_ID as string | undefined;

  if (!token) throw new Error("Falta FB_ACCESS_TOKEN");
  if (!accRaw) throw new Error("Falta FB_AD_ACCOUNT_ID");

  const act = normalizeActId(accRaw);
  const url = `https://graph.facebook.com/${ver}/${act}/transactions?limit=25`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Meta API error ${res.status}: ${txt}`);
  }
  return res.json() as Promise<{ data: Array<{ id: string; amount?: string; currency?: string; payment_method?: string; time?: string; }> }>;
}
