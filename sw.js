/* 1·2학년 받아쓰기 서비스 워커: 앱 설치와 오프라인 사용 */
const VERSION = "v8-3-lionmouse";
const CACHE = "dictation2-" + VERSION;
const FILES = ["./", "./index.html", "./worksheet-audio-1.js", "./worksheet-audio-2.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-512-maskable.png", "./apple-touch-icon.png", "./books/heungbu/index.html", "./books/heungbu/audio/S12.mp3", "./books/heungbu/audio/S02.mp3", "./books/heungbu/audio/S07.mp3", "./books/heungbu/audio/S04.mp3", "./books/heungbu/audio/S05.mp3", "./books/heungbu/audio/S14.mp3", "./books/heungbu/audio/S06.mp3", "./books/heungbu/audio/S09.mp3", "./books/heungbu/audio/S01.mp3", "./books/heungbu/audio/S11.mp3", "./books/heungbu/audio/S13.mp3", "./books/heungbu/audio/S15.mp3", "./books/heungbu/audio/S10.mp3", "./books/heungbu/audio/S03.mp3", "./books/heungbu/audio/S08.mp3", "./books/heungbu/images/S02.jpg", "./books/heungbu/images/S12.jpg", "./books/heungbu/images/S08.jpg", "./books/heungbu/images/S13.jpg", "./books/heungbu/images/S01.jpg", "./books/heungbu/images/S10.jpg", "./books/heungbu/images/S04.jpg", "./books/heungbu/images/S07.jpg", "./books/heungbu/images/S09.jpg", "./books/heungbu/images/S06.jpg", "./books/heungbu/images/S05.jpg", "./books/heungbu/images/S15.jpg", "./books/heungbu/images/S14.jpg", "./books/heungbu/images/S03.jpg", "./books/heungbu/images/S11.jpg", "./books/brothers/audio/S01.mp3", "./books/brothers/audio/S02.mp3", "./books/brothers/audio/S03.mp3", "./books/brothers/audio/S04.mp3", "./books/brothers/audio/S05.mp3", "./books/brothers/audio/S06.mp3", "./books/brothers/audio/S07.mp3", "./books/brothers/audio/S08.mp3", "./books/brothers/audio/S09.mp3", "./books/brothers/audio/S10.mp3", "./books/brothers/audio/S11.mp3", "./books/brothers/audio/S12.mp3", "./books/brothers/audio/S13.mp3", "./books/brothers/audio/S14.mp3", "./books/brothers/images/S01.jpg", "./books/brothers/images/S02.jpg", "./books/brothers/images/S03.jpg", "./books/brothers/images/S04.jpg", "./books/brothers/images/S05.jpg", "./books/brothers/images/S06.jpg", "./books/brothers/images/S07.jpg", "./books/brothers/images/S08.jpg", "./books/brothers/images/S09.jpg", "./books/brothers/images/S10.jpg", "./books/brothers/images/S11.jpg", "./books/brothers/images/S12.jpg", "./books/brothers/images/S13.jpg", "./books/brothers/images/S14.jpg", "./books/brothers/index.html", "./books/bride/audio/S01.mp3", "./books/bride/audio/S02.mp3", "./books/bride/audio/S03.mp3", "./books/bride/audio/S04.mp3", "./books/bride/audio/S05.mp3", "./books/bride/audio/S06.mp3", "./books/bride/audio/S07.mp3", "./books/bride/audio/S08.mp3", "./books/bride/audio/S09.mp3", "./books/bride/audio/S10.mp3", "./books/bride/audio/S11.mp3", "./books/bride/audio/S12.mp3", "./books/bride/audio/S13.mp3", "./books/bride/audio/S14.mp3", "./books/bride/images/S01.jpg", "./books/bride/images/S02.jpg", "./books/bride/images/S03.jpg", "./books/bride/images/S04.jpg", "./books/bride/images/S05.jpg", "./books/bride/images/S06.jpg", "./books/bride/images/S07.jpg", "./books/bride/images/S08.jpg", "./books/bride/images/S09.jpg", "./books/bride/images/S10.jpg", "./books/bride/images/S11.jpg", "./books/bride/images/S12.jpg", "./books/bride/images/S13.jpg", "./books/bride/images/S14.jpg", "./books/bride/index.html", "./books/sunwind/audio/S01.mp3", "./books/sunwind/audio/S02.mp3", "./books/sunwind/audio/S03.mp3", "./books/sunwind/audio/S04.mp3", "./books/sunwind/audio/S05.mp3", "./books/sunwind/audio/S06.mp3", "./books/sunwind/audio/S07.mp3", "./books/sunwind/audio/S08.mp3", "./books/sunwind/audio/S09.mp3", "./books/sunwind/audio/S10.mp3", "./books/sunwind/audio/S11.mp3", "./books/sunwind/audio/S12.mp3", "./books/sunwind/audio/S13.mp3", "./books/sunwind/audio/S14.mp3", "./books/sunwind/images/S01.jpg", "./books/sunwind/images/S02.jpg", "./books/sunwind/images/S03.jpg", "./books/sunwind/images/S04.jpg", "./books/sunwind/images/S05.jpg", "./books/sunwind/images/S06.jpg", "./books/sunwind/images/S07.jpg", "./books/sunwind/images/S08.jpg", "./books/sunwind/images/S09.jpg", "./books/sunwind/images/S10.jpg", "./books/sunwind/images/S11.jpg", "./books/sunwind/images/S12.jpg", "./books/sunwind/images/S13.jpg", "./books/sunwind/images/S14.jpg", "./books/sunwind/index.html", "./books/lionmouse/index.html", "./books/lionmouse/audio/S01.mp3", "./books/lionmouse/audio/S02.mp3", "./books/lionmouse/audio/S03.mp3", "./books/lionmouse/audio/S04.mp3", "./books/lionmouse/audio/S05.mp3", "./books/lionmouse/audio/S06.mp3", "./books/lionmouse/audio/S07.mp3", "./books/lionmouse/audio/S08.mp3", "./books/lionmouse/audio/S09.mp3", "./books/lionmouse/audio/S10.mp3", "./books/lionmouse/audio/S11.mp3", "./books/lionmouse/audio/S12.mp3", "./books/lionmouse/audio/S13.mp3", "./books/lionmouse/audio/S14.mp3", "./books/lionmouse/images/S01.jpg", "./books/lionmouse/images/S02.jpg", "./books/lionmouse/images/S03.jpg", "./books/lionmouse/images/S04.jpg", "./books/lionmouse/images/S05.jpg", "./books/lionmouse/images/S06.jpg", "./books/lionmouse/images/S07.jpg", "./books/lionmouse/images/S08.jpg", "./books/lionmouse/images/S09.jpg", "./books/lionmouse/images/S10.jpg", "./books/lionmouse/images/S11.jpg", "./books/lionmouse/images/S12.jpg", "./books/lionmouse/images/S13.jpg", "./books/lionmouse/images/S14.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("dictation2-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.headers.has("range") && url.pathname.endsWith(".mp3")) {
    e.respondWith((async () => {
      const cached = await caches.match(url.href, {ignoreSearch: true});
      if (!cached || cached.status !== 200) return fetch(req);
      const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "");
      if (!m || (!m[1] && !m[2])) return fetch(req);
      const data = await cached.arrayBuffer(), size = data.byteLength;
      const start = m[1] ? Number(m[1]) : Math.max(0,size-Number(m[2]));
      const end = m[1] && m[2] ? Math.min(Number(m[2]),size-1) : size-1;
      if (!size || start >= size || end < start || (!m[1] && Number(m[2]) === 0)) return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
      return new Response(data.slice(start,end+1),{status:206,headers:{"Content-Type":"audio/mpeg","Content-Length":String(end-start+1),"Content-Range":"bytes "+start+"-"+end+"/"+size,"Accept-Ranges":"bytes"}});
    })());
    return;
  }
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      if(res.ok) caches.open(CACHE).then(c => c.put(url.pathname.endsWith("/index.html") || url.pathname.endsWith("/") ? url.pathname : req, copy));
      return res;
    }).catch(() => caches.match(req, {ignoreSearch:true}).then(r => r || ((url.pathname === new URL("./",self.location).pathname || url.pathname === new URL("./index.html",self.location).pathname) ? caches.match("./index.html") : Response.error()))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
