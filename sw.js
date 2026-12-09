/* Ascensão — service worker: funciona offline depois da primeira visita. Mude VERSAO ao publicar uma nova versão. */
const VERSAO='ascensao-v10-1';
const ARQ=['./','index.html','jogo.html','manifest.webmanifest','favicon.ico','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-192.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','img/banner.png','img/capa.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return; // fontes do Google etc. seguem direto da rede
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSAO).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match('jogo.html'))));
});
