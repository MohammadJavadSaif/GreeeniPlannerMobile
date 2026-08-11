// Service Worker for GreeniPlanner Background Reminders & Notifications
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SHOW_NOTIFICATION') {
    const title = e.data.title || '🔔 GreeniPlanner Reminder';
    const options = {
      body: e.data.body || '',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: e.data.tag || 'reminder-' + Date.now(),
      renotify: true,
      vibrate: [200, 100, 200],
      data: { isDaily: e.data.isDaily }
    };
    self.registration.showNotification(title, options);
  }
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (let i = 0; i < clientList.length; i++) {
        let client = clientList[i];
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow('/');
      }
    })
  );
});
