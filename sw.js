const APP_URL = 'https://vbenyx.github.io/XPO-LOGISTICS/';
const APP_ICON = 'https://vbenyx.github.io/XPO-LOGISTICS/icon-192.png';
const APP_BADGE = 'https://vbenyx.github.io/XPO-LOGISTICS/badge-96.png';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));

// La página principal siempre fresca: sin esto, GitHub Pages la cachea 10 minutos
// y la app instalada sigue mostrando la versión anterior tras cada cambio.
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => fetch(e.request)));
  }
});

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || d.body || 'XPO';
  const url = (!d.url || d.url === '/' || d.url === 'https://vbenyx.github.io/') ? APP_URL : d.url;
  e.waitUntil(self.registration.showNotification(title, {
    body: d.title ? (d.body || '') : '',
    icon: APP_ICON,
    badge: APP_BADGE,
    tag: 'xpo-aviso',
    renotify: true,
    data: { url }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || APP_URL;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.startsWith(APP_URL) && 'focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
