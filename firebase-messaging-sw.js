importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBAu-HsXwy5IXed2D0Pos44etSuMK4j0-E",
  authDomain: "emergency-blood-finder-system.firebaseapp.com",
  projectId: "emergency-blood-finder-system",
  storageBucket: "emergency-blood-finder-system.firebasestorage.app",
  messagingSenderId: "490380735173",
  appId:  "1:490380735173:web:acfb27b6fd644e353b36ac"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Emergency Blood Finder";
  const options = {
    body: payload.notification?.body || "You have a new notification.",
    icon: "/favicon.ico"
  };

  self.registration.showNotification(title, options);
});
