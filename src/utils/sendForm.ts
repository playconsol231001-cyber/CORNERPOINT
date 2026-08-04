export async function sendForm(payload: Record<string, any>) {
  const base = import.meta.env.VITE_API_BASE || '';
  const urls = [
    `${base}/api/contact`,
    'http://localhost:4000/api/contact'
  ];

  let lastErr: any = null;
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const text = await res.text();
      // try parse json
      let json: any = null;
      try { json = JSON.parse(text); } catch (e) { /* ignore */ }

      if (!res.ok) {
        const message = (json && json.error) || text || `HTTP ${res.status}`;
        throw new Error(message);
      }
      return json || { ok: true };
    } catch (err) {
      lastErr = err;
      // try next url
    }
  }

  if (import.meta.env.MODE === 'development' || import.meta.env.VITE_FAKE_EMAIL === 'true') {
    console.warn('Form backend unavailable, using dummy success fallback.', lastErr);
    return { ok: true, dummy: true };
  }

  throw lastErr || new Error('Network error');
}
