// Rate limit sederhana in-memory: 3 kirim per 10 menit per IP.
// Catatan: di serverless (Vercel) memori tidak dibagi antar instance, jadi ini hanya
// lapisan pelindung dasar. Untuk perlindungan kuat gunakan penyimpanan eksternal.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}
