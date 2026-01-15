// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

// Substitua pelas mesmas configs do seu projeto
const firebaseConfig = {
  apiKey: "AIzaSyDZK9Oe4LqR7c4y8Qp7Yv5LmNb8WxYz123",
  authDomain: "chat-sofi-global.firebaseapp.com",
  databaseURL: "https://chat-sofi-global-default-rtdb.firebaseio.com",
  projectId: "chat-sofi-global",
  storageBucket: "chat-sofi-global.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  // Customize notification here
  const notificationTitle = payload.notification?.title || 'Nova mensagem';
  const notificationOptions = {
    body: payload.notification?.body || '',
    icon: '/icon.png' // troque pelo seu ícone
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});