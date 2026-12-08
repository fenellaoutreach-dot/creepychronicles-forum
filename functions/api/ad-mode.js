// Only use opt-out mode for selected countries. Fail closed if geo is unavailable.
const directCountries = new Set(['US','AU','NZ','PK']);
export function onRequestGet({ request }) {
  const country = request.cf?.country;
  const direct = directCountries.has(country) && request.headers.get('Sec-GPC') !== '1';
  return new Response(JSON.stringify({mode: direct ? 'direct' : 'choice'}), {
    headers: {'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
  });
}
