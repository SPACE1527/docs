self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(clients.claim()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then((list) => (list[0] ? list[0].focus() : clients.openWindow("./"))));
});

// 앱이 닫혀 있을 때 오는 푸시 알림
self.addEventListener("push", (e) => {
  const d = (e.data && e.data.json().data) || {};
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    if (list.some((c) => c.visibilityState === "visible")) return;
    return self.registration.showNotification(d.title || "Docs", { body: d.body, tag: d.id, icon: "icon-192.png" });
  }));
});
