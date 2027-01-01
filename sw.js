// The Jungle sin conexión. Primero siempre la red (la versión nueva); la copia guardada solo si no hay red o tarda más de 4 s.
// Solo guarda archivos de la propia web. Nunca /api/ (datos de la banda) ni otras webs. reset.html lo quita todo.
const C='jungle-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','img/logo.webp','img/icon-192.png']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const put=(req,res)=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(C).then(c=>c.put(req,cp)).catch(()=>{})}return res};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||/\/(api|_blob)\/|\/(test|diag|reset)\.html$/.test(u.pathname))return;
  const nav=r.mode==='navigate',key=nav?new Request(new URL('./',self.registration.scope)):r;
  // app.js?v=…, imágenes y fuentes no cambian de nombre sin cambiar de versión: de la copia si está
  if(!nav&&(/[?&]v=/.test(u.search)||/\/(img|fonts)\//.test(u.pathname))){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>put(r,x))));return}
  e.respondWith(new Promise(ok=>{let done=false;const fb=()=>caches.match(key,{ignoreSearch:nav}).then(h=>{if(!done&&h){done=true;ok(h)}return h});
    const t=setTimeout(fb,4000);
    fetch(r).then(x=>{clearTimeout(t);put(key,x.clone());if(!done){done=true;ok(x)}}).catch(()=>{clearTimeout(t);fb().then(h=>{if(!done){done=true;ok(h||Response.error())}})})}))});
