// Ersetzt den Service Worker der alten App unter limason17.github.io/Investment-Dashboard/.
// Er löscht die alten Zwischenspeicher, meldet sich ab und lädt offene Fenster neu: dann erscheint die Info-Seite.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key)
    await self.registration.unregister()
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url)
  })())
})
