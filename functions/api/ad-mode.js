// Automatic ads only in selected markets; fail closed if geo is unavailable.
const directCountries = new Set(['US','AU','NZ']);
const consentCountries = new Set(['CA','DE','NO','CH']);
export function onRequestGet({ request }) {
  const country = request.cf?.country;
  const mode = request.headers.get('Sec-GPC') === '1' ? 'disabled' : directCountries.has(country) ? 'direct' : consentCountries.has(country) ? 'choice' : 'disabled';
  return new Response(JSON.stringify({mode}), {
    headers: {'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
  });
}
