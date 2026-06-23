export async function sendEmailFallback(payload) {
  console.log('Booking payload:', payload);
  return { ok: true };
}
