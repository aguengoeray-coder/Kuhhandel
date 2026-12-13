// Service Worker: zeigt „Du bist dran“-Benachrichtigungen, wenn Kuhhandel zu ist.
// Er speichert nichts zwischen (keine Offline-Kopie), damit Updates sofort ankommen.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = {}; }
  // v2.2: Pushes kommen ohne Inhalt – die tägliche Kisten-Erinnerung läuft immer um 17:03 UTC (siehe worker/index.js)
  const now = new Date(); const kiste = !data.body && now.getUTCHours() === 7 && now.getUTCMinutes() >= 30;
  event.waitUntil((async () => {
    // v2.45.3 (Alp: „wenn ein Spieler dran ist, kommt ein Gong – das muss raus“): ist das Spiel gerade offen und sichtbar,
    // kommt die Meldung lautlos und verschwindet sofort wieder (iOS verlangt, dass jede Push-Nachricht etwas anzeigt)
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const open = !kiste && wins.some((c) => c.visibilityState === 'visible');
    const tag = kiste ? 'kuhhandel-kiste' : 'kuhhandel-dran';
    await self.registration.showNotification(data.title || 'Kuhhandel', {
      body: data.body || (kiste ? '☀️ Guten Morgen! Vergiss nicht, deine kostenlose Kuh-Kiste zu öffnen 🎁' : 'Du bist dran! 🐮'),
      icon: 'icons/icon-192.png',
      badge: 'icons/icon-192.png',
      tag,
      renotify: !open,
      silent: open,
    });
    if (open) { const list = await self.registration.getNotifications({ tag }); list.forEach((n) => n.close()); }
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  })());
});
