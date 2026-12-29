/* جودة الرحاب — service worker: يخلي التطبيق يفتح بسرعة من الكاش ويجيب أي تحديث في الخلفية */
const CACHE = 'joudat-quality-v150';
const SHELL = ['/manifest.webmanifest'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* الكاش الأول + تحديث في الخلفية: الفتح يبقى سريع والتحديث ييجي لوحده */
function staleWhileRevalidate(req) {
  return caches.open(CACHE).then(cache =>
    cache.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; /* قاعدة البيانات والملفات بتتبعت للنت مباشرة */

  /* صفحات HTML: من الشبكة الأول عشان أي تحديث يوصل على طول، والكاش بس لو مفيش نت */
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req).then(h => h || caches.match('/index.html')))
    );
    return;
  }

  event.respondWith(staleWhileRevalidate(req));
});
