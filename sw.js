/* Service worker de Nakhla — fichier GÉNÉRÉ par outils/generer-sw.py, ne pas modifier à la main. */
const VERSION = "e6e6eb487f57";
const CACHE = "nakhla-" + VERSION;
const FILES = ["./", "index.html", "assets/icons/apple-touch-icon.png", "assets/icons/favicon-32.png", "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/icons/icon-maskable-192.png", "assets/icons/icon-maskable-512.png", "assets/icons/logo.png", "css/papier.css", "css/style.css", "data/astuces.js", "data/conj.js", "data/curiosites.js", "data/gram/c.js", "data/gram/cp.js", "data/gram/ex2.js", "data/gram/n1.js", "data/gram/n2.js", "data/gram/n3.js", "data/gram/n4.js", "data/gram/s2.js", "data/gram/s3.js", "data/gram/s4.js", "data/gram/w.js", "data/grammaire.js", "data/guide.js", "data/lectures.js", "data/vocabulaire.js", "data/vocabulaire.json", "favicon.ico", "fonts/LICENSE-Amiri.txt", "fonts/LICENSE-Nunito.txt", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/arabe.woff", "fonts/nunito-latin-500-normal.woff2", "fonts/nunito-latin-700-normal.woff2", "fonts/nunito-latin-800-normal.woff2", "fonts/nunito-latin-900-normal.woff2", "js/android.js", "js/app.js", "js/conj.js", "js/conjauto.js", "js/curiosites.js", "js/grammaire.js", "js/guide.js", "js/lecture.js", "js/papier.js", "js/vitrine.js", "manifest.webmanifest", "sounds/completed.mp3", "sounds/correct.mp3", "sounds/wrong.mp3"];
const BC = typeof BroadcastChannel == "function" ? new BroadcastChannel("nakhla-sw") : null;
const url = f => new URL(f, self.registration.scope).href;
let done = 0;

/* Met en cache chaque fichier séparément : un échec n'empêche pas les autres */
let filling = null;
/* un seul remplissage à la fois ; relançable par la page si un fichier a échoué */
function fillOnce() { if (!filling) filling = fill().finally(() => { filling = null; }); return filling; }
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
  const miss = [];
  for (const f of FILES) if (!(await c.match(url(f)))) miss.push(f);
  return miss;
}

self.addEventListener("install", e => { e.waitUntil(fillOnce().then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x.startsWith("nakhla-") && x !== CACHE).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
      .then(fillOnce) /* complète ce qui aurait échoué à l'installation */
  );
});
self.addEventListener("message", e => {
  const reply = () => count().then(m => e.ports[0] && e.ports[0].postMessage({ done: FILES.length - m.length, total: FILES.length, missing: m, version: VERSION }));
  if (e.data === "status") e.waitUntil(reply());
  /* nouvel essai demandé par la page pour les fichiers manquants */
  if (e.data === "fill") e.waitUntil(fillOnce().then(reply));
});

/* Cache d'abord (paramètres d'URL ignorés), puis réseau ; ce qui vient du réseau est ajouté au cache */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  /* Annonce d’ouverture : toujours lue sur le réseau (vitrine.js garde lui-même la dernière version) */
  if (/\/(vitrine\.json|vitrine\/)/.test(new URL(req.url).pathname)) return;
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
