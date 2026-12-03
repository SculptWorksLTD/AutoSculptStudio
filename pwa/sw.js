// AutoSculpt Studio - phone page. © 2026 Enrico Migliorati. All rights reserved.
// Only what makes the page installable on the home screen: every request goes to the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
// a tap on a notice brings the page back
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : self.clients.openWindow('/'))); });
