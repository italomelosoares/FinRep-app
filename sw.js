const BUILD="a7ae546e41",V="finrep-"+BUILD,SHELL=["./","index.html","config.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf("finrep-")===0&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* Página, configuração e manifesto: rede primeiro (atualização aparece assim que houver internet); sem internet ou rede lenta (4 s), usa o que está guardado. Ícones: guardado primeiro. */
function netFirst(req){return new Promise(res=>{let done=false;const give=r=>{if(!done&&r){done=true;res(r);return true}return false};
const fb=()=>caches.match(req,{ignoreSearch:true}).then(c=>c||caches.match("index.html"));
const t=setTimeout(()=>{fb().then(give)},4000);
fetch(req).then(r=>{clearTimeout(t);if(r.ok){const k=r.clone();caches.open(V).then(x=>x.put(req,k))}if(!give(r)&&!r.ok){}}).catch(()=>{clearTimeout(t);fb().then(c=>{if(!give(c))res(Response.error())})})})}
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
const p=u.pathname,shell=e.request.mode==="navigate"||/\/(index\.html|config\.js|manifest\.webmanifest)?$/.test(p);
e.respondWith(shell?netFirst(e.request):caches.match(e.request,{ignoreSearch:true}).then(c=>c||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(x=>x.put(e.request,k))}return r})))});
