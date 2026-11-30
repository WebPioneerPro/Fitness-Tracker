// Kill switch for the service worker earlier versions of FitTrack installed.
// Browsers that still have it registered fetch this file on their next visit; it clears the old
// offline cache, unregisters itself and reloads open tabs so they get the current site.
// Safe to delete once old installs have had time to update.

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      for (const client of clients) client.navigate(client.url);
    })(),
  );
});
