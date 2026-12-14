const APP_URL = 'https://vbenyx.github.io/XPO-LOGISTICS/';
const AVATAR = 'https://vbenyx.github.io/XPO-LOGISTICS/avatar.png';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || 'XPO LOGISTICS';
  const url = (!d.url || d.url === '/' || d.url === 'https://vbenyx.github.io/') ? APP_URL : d.url;
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '',
    icon: d.icon || AVATAR,
    badge: d.badge || AVATAR,
    image: d.image || AVATAR,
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
