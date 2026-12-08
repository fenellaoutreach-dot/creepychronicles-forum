// Worldwide ad eligibility; conservative consent fallback for unclassified locations.
const directCountries = new Set(['US','AU','NZ','PK','AE','HK','MY','PH','TW']);
const consentCountries = new Set(['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH','CA','BR','TR','ZA','KR','CN','SA','NG','JP','IN','SG','TH','ID','VN','IL','AR','CO','CL','MX','PE','EC','UY','KE']);
export function onRequestGet({ request }) {
  const country = request.cf?.country;
  const mode = request.headers.get('Sec-GPC') === '1' ? 'disabled' : consentCountries.has(country) ? 'choice' : directCountries.has(country) ? 'direct' : 'choice';
  return new Response(JSON.stringify({mode}), {
    headers: {'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}
  });
}
