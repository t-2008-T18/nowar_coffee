/* ============================================================
   NOWAR CAFÉ — Firebase configuration (single source of truth)
   ============================================================
   عبّي هذا الملف فقط بإعدادات مشروع Firebase الخاص بك (مرة واحدة)،
   وكل الصفحات (login.html / admin.html / cart.html) رح تشتغل تلقائياً.

   من وين أجيب هذي القيم؟
   1) روح لـ https://console.firebase.google.com وأنشئ مشروع جديد
   2) فعّل Authentication → Email/Password، وأنشئ حساب أدمن (إيميل + كلمة سر)
   3) فعّل Firestore Database (Start in production mode)
   4) من Project Settings → عمل "Web App" جديد، وانسخ القيم تحت
   ============================================================ */

export const firebaseConfig = {
  apiKey:            "AIzaSyBUMcOvFEOQogTcznzW3C0ScPPrHkj2Yrw",
  authDomain:        "nowarcoffee-a3fed.firebaseapp.com",
  projectId:         "nowarcoffee-a3fed",
  storageBucket:     "nowarcoffee-a3fed.firebasestorage.app",
  messagingSenderId: "867279131591",
  appId:             "1:867279131591:web:ad004a50a1b4563ea5ffe2"
};
