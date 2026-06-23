export function validateBooking(data) {
  const required = ['name', 'phone', 'destination'];
  const missing = required.filter((key) => !String(data[key] || '').trim());
  return { ok: missing.length === 0, missing };
}
