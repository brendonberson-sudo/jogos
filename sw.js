/* Service worker mínimo: deixa o site instalável e sempre busca a versão nova na rede. */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
