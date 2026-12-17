const API_URL = import.meta.env.VITE_API_URL;
const DEV_TOKEN = import.meta.env.VITE_DEV_TOKEN; // temporaire : remplacé au jour 4

// Le seul endroit du projet qui appelle fetch.
export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(DEV_TOKEN ? { Authorization: `Bearer ${DEV_TOKEN}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    // fetch ne lève pas d'erreur sur un 4xx/5xx : on le fait ici, avec le message du backend.
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  return res;
}
