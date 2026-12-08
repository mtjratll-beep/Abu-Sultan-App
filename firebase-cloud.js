/* Firebase Realtime Database bridge for Abu Sultan store.
   Public pages read catalog/configuration; customer checkout creates append-only orders.
   Admin writes are performed from admin.html after Firebase Auth verifies the manager UID. */
(function(){
  const CONFIG = {
    apiKey: "AIzaSyCWSk_HLtOYCFacPN8joDp1nOVdIj82LDA",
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
  // الرقم الموحد للمدير: يُقرأ دائماً من المسار نفسه الذي تحفظه لوحة المدير.
  window.abuGetManagerWhatsapp = async function(){
    let raw = '';
    try {
      const snap = await window.abuSultanDb.ref('store/settings/whatsapp').once('value');
      if (snap.exists()) raw = snap.val();
    } catch (e) {
      console.warn('تعذر قراءة رقم المدير من Firebase؛ ستتم تجربة النسخة المحفوظة.', e);
    }
    if (!raw) {
      try {
        const cached = localStorage.getItem('as_whatsapp_v1');
        if (cached) { try { raw = JSON.parse(cached); } catch (_) { raw = cached; } }
      } catch (_) {}
    }
    let digits = String(raw || '').replace(/\\D/g, '');
    if (digits.startsWith('00967')) digits = digits.slice(2);
    if (digits.startsWith('0')) digits = digits.slice(1);
    if (digits.startsWith('7') && digits.length === 9) digits = '967' + digits;
    if (/^9677\\d{8}$/.test(digits)) {
      try { localStorage.setItem('as_whatsapp_v1', JSON.stringify(digits)); } catch (_) {}
      return digits;
    }
    return '';
  };

  window.abuSultanFirebaseConfig = CONFIG;
})();
