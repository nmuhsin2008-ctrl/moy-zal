// Мой дом: при интернете берёт свежие файлы с GitHub, без интернета — сохранённые.
const V='dom-2',F=['./','index.html','app.js','manifest.webmanifest','dom-180.png','dom-512.png'];
let fresh=false;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dom-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const key=u=>{u=new URL(u);u.search='';u.hash='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10);return u.href};
async function pull(url){const r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw r.status;const c=await caches.open(V),k=key(url),old=await c.match(k);
 let changed=false;if(old){const[a,b]=await Promise.all([old.clone().text(),r.clone().text()]);changed=a!==b}await c.put(k,r.clone());return{r,changed}}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(u.searchParams.has('dom-check'))return e.respondWith((async()=>{let ch=fresh;for(const f of['app.js','./']){try{ch=(await pull(new URL(f,registration.scope).href)).changed||ch}catch(x){}}fresh=false;return new Response(ch?'1':'0')})());
 if(/\.(png|jpe?g|gif|webp|svg)$/i.test(u.pathname))return e.respondWith(caches.match(key(q.url)).then(r=>r||fetch(q)));
 e.respondWith((async()=>{const cached=await caches.match(key(q.url));const net=pull(q.url);
  if(!cached)return net.then(x=>x.r).catch(()=>caches.match(key(new URL('./',registration.scope).href)));
  const t=new Promise(ok=>setTimeout(()=>ok(null),3000));const w=await Promise.race([net.then(x=>x.r).catch(()=>cached),t]);
  if(w)return w;net.then(x=>{if(x.changed)fresh=true}).catch(()=>{});return cached})());
});
