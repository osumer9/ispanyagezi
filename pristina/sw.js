// Eski /pristina/ kaydını temizler; site artık kökte.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.registration.unregister()));
