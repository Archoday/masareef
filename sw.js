"use strict";

// One cache per Pages project, even on the same GitHub account.
const base = self.registration.scope;
const prefix = "masareef-home:" + base + ":";
const cacheName = prefix + "v28";
// The on-device AI library (about 7 MB) is kept in its own cache so app updates don't download it again.
const vendorCache = "masareef-vendor:" + base + ":web-llm-0.2.89";
const vendorBase = new URL("vendor/", base).href;
const shell = new URL("index.html", base).href;
const assets = ["index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png",
  "fonts/noto-kufi-arabic-arabic-400-normal.woff2", "fonts/noto-kufi-arabic-arabic-500-normal.woff2",
  "fonts/noto-kufi-arabic-arabic-600-normal.woff2", "fonts/noto-kufi-arabic-arabic-700-normal.woff2",
  "fonts/host-grotesk-latin-400-normal.woff2", "fonts/host-grotesk-latin-500-normal.woff2",
  "fonts/host-grotesk-latin-600-normal.woff2", "fonts/host-grotesk-latin-700-normal.woff2"]
  .map(path => new URL(path, base).href);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: "reload"})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

// The page itself: network first (so updates arrive), cached copy when offline or slow.
// Fonts and icons: cache first. Anything else (the optional Claude API call, the AI model files) is left alone;
// the model files are stored by the AI library itself.
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  const key = url.href === base ? shell : url.href;
  if (key.startsWith(vendorBase)) {
    event.respondWith((async () => {
      const cache = await caches.open(vendorCache);
      const cached = await cache.match(key);
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok) await cache.put(key, response.clone());
      return response;
    })());
    return;
  }
  if (!assets.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (key === shell) {
      try {
        const response = await Promise.race([
          fetch(event.request),
          new Promise((_, reject) => setTimeout(() => reject(new Error("slow")), 3500))
        ]);
        if (response.ok) { await cache.put(key, response.clone()); return response; }
      } catch {}
      const cached = await cache.match(key);
      if (cached) return cached;
      return fetch(event.request);
    }
    const cached = await cache.match(key);
    if (cached) return cached;
    const response = await fetch(event.request);
    if (response.ok) await cache.put(key, response.clone());
    return response;
  })());
});
