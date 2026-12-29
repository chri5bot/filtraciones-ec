self.addEventListener("push", (e) =>
  e.waitUntil(
    self.registration.showNotification("Filtraciones EC", {
      body: e.data.json().body,
      tag: "filtraciones",
      icon: "/icon.svg",
    }),
  ),
);
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow("/#novedades"));
});
