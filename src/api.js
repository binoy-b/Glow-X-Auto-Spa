const apiOrigin = (import.meta.env.VITE_BILLING_API_URL || '').replace(/\/+$/, '');

export async function submitLead(endpoint, body) {
  const response = await fetch(`${apiOrigin}/api/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Submission failed (${response.status})`);
  }
  return data;
}
