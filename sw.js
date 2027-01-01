const V = 'sense-v30', SHELL = ['./', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'cairo-ar.woff2', 'cairo-la.woff2', 'team/', 'team/team.js'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL.map((u) => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('sense-v') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
/* ملفات التطبيق بس. الأرقام عمرها ما بتتخزن على الموبايل */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  /* بيفتح من الموبايل على طول، وبيجيب التحديث في الخلفية للمرة الجاية */
  const net = fetch(e.request, {cache: 'no-cache'}).then((r) => { if (r.ok && !r.redirected) { const c = r.clone(); return caches.open(V).then((x) => x.put(e.request, c)).then(() => r); } return r; });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.open(V).then((c) => c.match(e.request.mode === 'navigate' ? (new URL(e.request.url).pathname.includes('/team/') ? 'team/' : './') : e.request, {ignoreSearch: true})).then((r) => r || net));
});
self.addEventListener('push', (e) => e.waitUntil((async () => {
  let n = null;
  try {
    const s = await (await (await caches.open('sense-session')).match('/session')).json();
    n = (await (await fetch(s.api, {method: 'POST', body: JSON.stringify({fn: 'inbox', token: s.token})})).json()).mine;
  } catch (x) {}
  await self.registration.showNotification(n ? n.title : 'SENSE', {body: n ? n.body : 'عندك إشعار جديد. افتح التطبيق.', icon: 'icon-192.png', tag: n ? n.id : 'sense', dir: 'rtl', lang: 'ar'});
  for (const c of await self.clients.matchAll({type: 'window'})) c.postMessage('news');
})()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then((l) => { if (l[0]) { l[0].postMessage('open'); return l[0].focus(); } return self.clients.openWindow('./#note'); }));
});
