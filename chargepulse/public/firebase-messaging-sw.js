// Firebase Messaging SW (modo compat para simplicidad)
importScripts("https://www.gstatic.com/firebasejs/10.12.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.1/firebase-messaging-compat.js");
firebase.initializeApp({ messagingSenderId: self.MESSAGING_SENDER_ID || "000000000000" });
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || "ChargePulse";
  const options = {
    body: (payload.notification && payload.notification.body) || "Nuevo cobro detectado.",
    icon: "/icons/icon-192.png",
    data: payload.data || {}
  };
  self.registration.showNotification(title, options);
});
