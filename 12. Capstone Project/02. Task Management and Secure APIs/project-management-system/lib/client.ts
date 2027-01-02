// Browser helper that understands the API response format
export async function api<T = unknown>(url: string, method = "GET", body?: object): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const json = await res.json().catch(() => null);
  if (!json?.success) {
    const details = Object.values(json?.error?.details ?? {}).join(". ");
    throw new Error(details || json?.error?.message || "Request failed");
  }
  return json.data as T;
}
