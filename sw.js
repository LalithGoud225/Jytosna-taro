/* Lets the site open without internet after the first visit. Change VERSION after every update. */
const VERSION = "jt-1";
const FILES = ["./", "index.html", "reading.html", "cards.html", "manifest.webmanifest", "css/site.css", "img/icon.svg", "img/back.svg", "js/config.js", "js/data-cards.js", "js/data-pictures.js", "js/moon.js", "js/common.js", "js/home.js", "js/reading.js", "js/cards.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("jt-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), font = /(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== "GET" || (u.origin !== location.origin && !font)) return;
  const save = r => { if (r.ok || r.type === "opaque") { const copy = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put(e.request, copy))); } return r; };
  if (font || u.pathname.includes("/img/")) e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(save)));
  else e.respondWith(fetch(u.href, { cache: "no-cache" }).then(save).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match("index.html"))));
});
