export const BOOKING_PROVIDER = 'https://vanloese-kropsterapi.planway.com/';
export function bookingHref(value) {
  return typeof value === 'string' && /^https?:\/\/vanloese-kropsterapi\.planway\.com\/?(?:[?#].*)?$/i.test(value) ? '/book/' : value;
}
export function buttonLabel(value) { return typeof value === 'string' ? value.replace(/\s*→\s*$/, '') : value; }
export function normalizeBookingContent(node) {
  if (Array.isArray(node)) return node.map(normalizeBookingContent);
  if (!node || typeof node !== 'object') return node;
  const result = Object.fromEntries(Object.entries(node).map(([key, value]) => [key, normalizeBookingContent(value)]));
  if (result.type === 'link' && result.fields?.url) result.fields.url = bookingHref(result.fields.url);
  return result;
}
