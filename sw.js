// 13동작 워밍업 타이머 — 오프라인 실행용 서비스 워커
const VER = "wt-v8";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "voice/p.mp3", "voice/rest.mp3", "voice/fin.mp3", "voice/last.mp3", "voice/s01.mp3", "voice/s02.mp3", "voice/s03.mp3", "voice/s04.mp3", "voice/s05.mp3", "voice/s06.mp3", "voice/s07.mp3", "voice/s08.mp3", "voice/s09.mp3", "voice/s10.mp3", "voice/s11.mp3", "voice/s12.mp3", "voice/s13.mp3", "voice/n01.mp3", "voice/n02.mp3", "voice/n03.mp3", "voice/n04.mp3", "voice/n05.mp3", "voice/n06.mp3", "voice/n07.mp3", "voice/n08.mp3", "voice/n09.mp3", "voice/n10.mp3", "voice/n11.mp3", "voice/n12.mp3"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.url.startsWith("blob:")) return;
  const page = req.mode === "navigate";
  // 페이지는 새 버전 우선(네트워크 → 캐시), 나머지(아이콘·글꼴)는 캐시 우선
  e.respondWith(
    page
      ? fetch(req).then(r => { const c = r.clone(); caches.open(VER).then(x => x.put("index.html", c)); return r; })
          .catch(() => caches.match("index.html"))
      : caches.match(req).then(hit => hit || fetch(req).then(r => {
          if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(VER).then(x => x.put(req, c)); }
          return r;
        }))
  );
});
