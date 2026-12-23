// Service Worker: hält die Seite und die Tonaufnahmen offline bereit.
// Gespeichert werden nur diese festen Dateien, nie Sprachaufnahmen oder Texte.
// Nach jeder Änderung an der Seite die Nummer erhöhen.
const CACHE = "sprechtrainer-v2";
const TON = "toene.bin?v=ec522fa440";   // wird von tools/sprech_bauen.py gesetzt
const DATEIEN = ["./", "index.html", "karten.js", TON, "mqtt.min.js", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: "reload" })))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))));
  self.clients.claim();
});
// Töne: zuerst aus dem Speicher (die Version steckt in der Adresse).
// Alles andere: zuerst im Netz nachsehen (für Updates), sonst aus dem Speicher.
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (u.pathname.endsWith("/toene.bin")) e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
  else e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
