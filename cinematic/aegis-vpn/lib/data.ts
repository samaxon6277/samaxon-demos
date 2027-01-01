export type City = { city: string; country: string; region: string; ping: number; load: number; ip: string; lat: number; lon: number };
// Illustrative demo locations only — not a real server network.
export const CITIES: City[] = [
  { city: "Mumbai", country: "India", region: "Asia", ping: 18, load: 34, ip: "103.86.••.14", lat: 19.07, lon: 72.87 },
  { city: "Singapore", country: "Singapore", region: "Asia", ping: 42, load: 51, ip: "128.199.••.07", lat: 1.35, lon: 103.82 },
  { city: "Tokyo", country: "Japan", region: "Asia", ping: 88, load: 27, ip: "45.76.••.21", lat: 35.68, lon: 139.69 },
  { city: "Sydney", country: "Australia", region: "Oceania", ping: 132, load: 19, ip: "139.180.••.09", lat: -33.87, lon: 151.21 },
  { city: "Frankfurt", country: "Germany", region: "Europe", ping: 96, load: 44, ip: "116.203.••.33", lat: 50.11, lon: 8.68 },
  { city: "London", country: "United Kingdom", region: "Europe", ping: 104, load: 58, ip: "139.162.••.45", lat: 51.5, lon: -0.12 },
  { city: "Amsterdam", country: "Netherlands", region: "Europe", ping: 99, load: 39, ip: "95.179.••.12", lat: 52.37, lon: 4.9 },
  { city: "Zurich", country: "Switzerland", region: "Europe", ping: 101, load: 22, ip: "185.93.••.60", lat: 47.37, lon: 8.54 },
  { city: "New York", country: "United States", region: "Americas", ping: 168, load: 63, ip: "45.33.••.18", lat: 40.71, lon: -74.0 },
  { city: "Toronto", country: "Canada", region: "Americas", ping: 176, load: 31, ip: "159.203.••.27", lat: 43.65, lon: -79.38 },
  { city: "São Paulo", country: "Brazil", region: "Americas", ping: 244, load: 26, ip: "177.54.••.08", lat: -23.55, lon: -46.63 },
  { city: "Johannesburg", country: "South Africa", region: "Africa", ping: 148, load: 17, ip: "102.130.••.41", lat: -26.2, lon: 28.05 },
];
export const REGIONS = ["All regions", "Asia", "Europe", "Americas", "Oceania", "Africa"];
export const PLANS = [
  { id: "basic", name: "Aegis Basic", monthly: 299, yearly: 149, tag: "For everyday browsing", features: ["5 devices at once", "94 demo locations", "WireGuard-style fast protocol", "Kill switch included"] },
  { id: "plus", name: "Aegis Plus", monthly: 499, yearly: 249, tag: "Our most loved shield", features: ["10 devices at once", "Streaming-optimised servers", "Double-hop privacy route", "Threat blocker + kill switch", "Priority support"] },
  { id: "complete", name: "Aegis Complete", monthly: 799, yearly: 399, tag: "For families & teams", features: ["Unlimited devices", "Dedicated demo IP option", "Password vault included", "1 TB encrypted cloud demo", "Priority support, always"] },
];
export const FAQS = [
  { q: "What does Aegis actually do?", a: "It wraps your connection in an encrypted tunnel, so your internet provider, the café Wi-Fi and curious trackers see scrambled traffic instead of your activity. Your visible location becomes the server city you choose. This page is a design demo, so the tunnel here is simulated on screen." },
  { q: "Will it slow my internet down?", a: "Any VPN adds a small detour. Aegis is designed around a modern lightweight protocol and nearby servers, so in this demo the speed readout stays close to your line speed. Pick the closest city for the lowest ping." },
  { q: "How many devices can I protect?", a: "Basic covers 5 devices, Plus covers 10, and Complete is unlimited in this demo pricing. One account signs in everywhere — phone, laptop, tablet and TV." },
  { q: "Do you keep logs of my activity?", a: "The Aegis promise in this concept is a strict no-logs policy: no browsing history, no traffic content, no connection timestamps stored. Independent audits are part of the product story we designed." },
  { q: "Can I cancel anytime?", a: "Yes. Plans are month-to-month or yearly with a 30-day money-back window in this demo offer. Cancelling takes two taps from your account page — no calls, no retention maze." },
  { q: "Is this a real product I can buy today?", a: "Not yet — Aegis VPN is a cinematic concept demo crafted by SamaXon Digital Solutions to show what a premium VPN site can feel like. Prices, server counts and speeds on this site are illustrative." },
];
