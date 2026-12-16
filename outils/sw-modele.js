/* Service worker de Nakhla — fichier GÉNÉRÉ par outils/generer-sw.py, ne pas modifier à la main. */
const VERSION = "__VERSION__";
const CACHE = "nakhla-" + VERSION;
const FILES = __FILES__;
const BC = typeof BroadcastChannel == "function" ? new BroadcastChannel("nakhla-sw") : null;
const url = f => new URL(f, self.registration.scope).href;
let done = 0;

/* Met en cache chaque fichier séparément : un échec n'empêche pas les autres */
async function fill() {
  const c = await caches.open(CACHE);
  done = 0;
  for (const f of FILES) {
    const u = url(f);
    try {
      if (!(await c.match(u))) {
        const r = await fetch(u, { cache: "reload" });
        if (r.ok) await c.put(u, r);
      }
    } catch (e) {}
    done++;
    if (BC) BC.postMessage({ t: "progress", done, total: FILES.length, version: VERSION });
  }
}
async function count() {
  const c = await caches.open(CACHE);
  let n = 0;
  for (const f of FILES) if (await c.match(url(f))) n++;
  return n;
}

self.addEventListener("install", e => { e.waitUntil(fill().then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x.startsWith("nakhla-") && x !== CACHE).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
      .then(fill) /* complète ce qui aurait échoué à l'installation */
  );
});
self.addEventListener("message", e => {
  if (e.data === "status") count().then(n => e.ports[0] && e.ports[0].postMessage({ done: n, total: FILES.length, version: VERSION }));
});

/* Cache d'abord (paramètres d'URL ignorés), puis réseau ; ce qui vient du réseau est ajouté au cache */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  /* Publicité : toujours lue sur le réseau (pub.js garde lui-même la dernière version) */
  if (/\/(pub\.json|pubs\/)/.test(new URL(req.url).pathname)) return;
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
      return res;
    } catch (err) {
      /* Hors ligne : toute page inconnue renvoie vers l'accueil */
      if (req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html"))
        return Response.redirect(url("index.html"), 302);
      return new Response("", { status: 504, statusText: "Hors ligne" });
    }
  })());
});
