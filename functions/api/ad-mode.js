// Worldwide advertising; consent in the four configured countries and unknown locations.
const consentCountries = new Set(['CA','DE','NO','CH']);
export function onRequestGet({ request }) {
  const country = request.cf?.country;
  const known = typeof country === 'string' && /^[A-Z]{2}$/.test(country) && !['XX','T1'].includes(country);
  const mode = request.headers.get('Sec-GPC') === '1' ? 'disabled' : !known || consentCountries.has(country) ? 'choice' : 'direct';
  return new Response(JSON.stringify({mode}), {
    headers: {'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
  });
}
