// ネット優先（更新がすぐ届く）。取得できないときだけキャッシュを使う。
const C='koumin-drill-v8';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-32.png", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./shared/core.css", "./shared/core.js", "./shared/ct.js", "./ct/", "./ct/index.html", "./ct/theme.css", "./ct/main.js", "./ctdata/kokyo.js", "./ctdata/rinri.js", "./ctdata/seikei.js", "./shared/gen-koumin.js", "./shared/loadall.js", "./mix/", "./mix/index.html", "./mix/theme.css", "./mix/main.js", "./teacher/", "./teacher/index.html", "./teacher/teacher.css", "./teacher/main.js", "./mock/", "./mock/index.html", "./mock/mock.css", "./mock/main.js", "./kokyo/", "./kokyo/index.html", "./kokyo/theme.css", "./kokyo/data.js", "./kokyo/main.js", "./rinri/", "./rinri/index.html", "./rinri/theme.css", "./rinri/data.js", "./rinri/main.js", "./seikei/", "./seikei/index.html", "./seikei/theme.css", "./seikei/data.js", "./seikei/main.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})
 .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
