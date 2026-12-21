/* ============================================================
   firebase-config.js  —  лежит рядом с index.html
   Пока ниже стоит null, приложение работает в демо-режиме.
   ============================================================

   КАК ПОДКЛЮЧИТЬ
   1. console.firebase.google.com → Add project → создайте проект.
   2. Project settings (шестерёнка) → Your apps → значок </> (Web) →
      зарегистрируйте приложение → скопируйте объект firebaseConfig.
   3. Build → Authentication → Get started → Sign-in method →
      включите «Phone». Для проверки добавьте тестовые номера
      (Phone → Phone numbers for testing), SMS тогда не нужны.
   4. Authentication → Settings → Authorized domains → Add domain:
      ВАШЛОГИН.github.io
   5. Build → Firestore Database → Create database → вкладка Rules →
      вставьте правила из блока ниже → Publish.
   6. Замените null ниже на свой объект и загрузите файл на GitHub.
*/

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBpJnBLk9GM3Agoi9eg_yu5be6V_b4uz08",
  authDomain: "hubgram-695dc.firebaseapp.com",
  projectId: "hubgram-695dc",
  storageBucket: "hubgram-695dc.firebasestorage.app",
  messagingSenderId: "407283108362",
  appId: "1:407283108362:web:980a16d96cda305355edf3"
};

/* Пример (вставьте свои значения вместо null выше):
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "ваш-проект.firebaseapp.com",
  projectId: "ваш-проект",
  storageBucket: "ваш-проект.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/

/* ============================================================
   ПРАВИЛА FIRESTORE (вставить во вкладку Rules и нажать Publish)
   ============================================================

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /rooms/{room} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.name is string
        && request.resource.data.name.size() <= 60;

      match /messages/{msg} {
        allow read: if request.auth != null;
        allow create: if request.auth != null
          && request.resource.data.uid == request.auth.uid
          && request.resource.data.text is string
          && request.resource.data.text.size() <= 2000;
        allow delete: if request.auth != null
          && resource.data.uid == request.auth.uid;
      }
    }

    match /users/{uid} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == uid;
    }

    match /usernames/{name} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid;
      allow update: if request.auth != null
        && resource.data.uid == request.auth.uid;
    }
  }
}
*/
