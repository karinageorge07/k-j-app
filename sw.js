/* K + J · recibe los avisos y abre la app al tocarlos. No guarda datos. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let n = null; try { n = e.data.json().notification; } catch { /* llegó sin texto */ }
  e.waitUntil(self.registration.showNotification((n && n.title) || 'K + J', { body: (n && n.body) || 'Hay algo nuevo', icon: 'icono.png', badge: 'icono.png', tag: 'kj', renotify: true, data: { url: (n && n.navigate) || './' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const u = new URL(e.notification.data.url, self.registration.scope); if (u.origin !== self.location.origin) return;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((L) => (L[0] ? L[0].focus().then((c) => c.postMessage({ ir: u.hash.slice(1) })) : self.clients.openWindow(u.href))));
});
