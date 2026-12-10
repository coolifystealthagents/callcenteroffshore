const assigned = {
  "top-call-center-outsourcing-companies": "/images/article-stock/top-call-center-outsourcing-companies-title.webp",
  "best-call-center-outsourcing-companies-in-usa": "/images/article-stock/best-call-center-outsourcing-companies-in-usa-title.webp",
  "call-center-outbound-consent-evidence-study": "/images/article-stock/bank/call-center-outbound-consent-evidence-study-stock.webp",
  "offshore-call-center-vendor-evidence-request-study": "/images/article-stock/bank/offshore-call-center-vendor-evidence-request-study-stock.webp",
  "call-center-qa-scorecard": "/images/article-stock/bank/call-center-qa-scorecard-stock.webp"
};
const photos = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"];

export function stockCover(slug) {
  const key = String(slug || '').split('/').filter(Boolean).pop() || '';
  if (Object.hasOwn(assigned, key)) return assigned[key];
  let hash = 0;
  for (const character of key) hash = (Math.imul(hash, 31) + character.charCodeAt(0)) >>> 0;
  return '/images/article-stock/bank/' + photos[hash % photos.length] + '.webp';
}
