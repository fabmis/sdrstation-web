// Riceve le notifiche e le mostra; al tocco apre la pagina delle sonde.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) { d = { t: 'Sonda', b: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.t || 'SDR Station', { body: d.b || '', icon: 'icona-192.png', data: { u: d.u || './' }, tag: d.t || 'sonda' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const u = (e.notification.data && e.notification.data.u) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { for (const c of cs) if (c.url.startsWith(u) && 'focus' in c) return c.focus(); return self.clients.openWindow(u); }));
});
