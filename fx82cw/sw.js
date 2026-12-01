// Emulatoren har flyttet til https://havardbj.github.io/kalkulator/
// Denne service workeren rydder bort den gamle og avregistrerer seg selv.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(n => Promise.all(n.filter(x => x.startsWith("fx82cw-")).map(x => caches.delete(x))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then(cs => cs.forEach(c => c.navigate("https://havardbj.github.io/kalkulator/")))
  );
});
