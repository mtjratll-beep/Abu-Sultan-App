/* Firebase Realtime Database bridge for Abu Sultan store.
   Public pages read catalog/configuration; customer checkout creates append-only orders.
   Admin writes are performed from admin.html after Firebase Auth verifies the manager UID. */
(function(){
  const CONFIG = {
    apiKey: "AIzaSyCWS_kHLtOYCFacPN8joDp1nOVdIj82LDA",
    authDomain: "abu-sultan-app--buy-a.firebaseapp.com",
    databaseURL: "https://abu-sultan-app--buy-a-default-rtdb.firebaseio.com",
    projectId: "abu-sultan-app--buy-a",
    storageBucket: "abu-sultan-app--buy-a.firebasestorage.app",
    messagingSenderId: "344748192870",
    appId: "1:344748192870:web:24f5aed2b53a654c40a9a7",
    measurementId: "G-9NTB4V7QXG"
  };
  if (!window.firebase || !firebase.apps.length) firebase.initializeApp(CONFIG);
  window.abuSultanDb = firebase.database();
  window.abuSultanFirebaseConfig = CONFIG;
})();
