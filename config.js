/* ==========================================================================
   جودة الرحاب — ملف الإعداد الوحيد (تعديله على GitHub مباشرة، من غير إعادة بناء)
   mode: 'local' = الإرسالات على جهاز اللي بيرفع (تجريبي)
         'firebase' = الإرسالات بتتوصل للوحة المدير
   accounts: حسابات الدخول — محفوظة كـ SHA-256، الباسورد نفسه مش موجود في الملف
   ========================================================================== */
window.QF_CONFIG = {
  "mode": "local",
  "firebase": {
    "apiKey": "",
    "projectId": "",
    "bucket": ""
  },
  "adminName": "",
  "maxPhotos": 5,
  "allowRepeat": true,
  "photoMaxSide": 1000,
  "photoQuality": 0.7,
  "accounts": [
    {"u":"demo","h":"6bbb7be00fa943ea10d2de46a218ce7a0d3e54d5ef3cbe8b45cfa920eec8ecfa","admin":true,"demo":true},
    {
      "u": "rehab1",
      "h": "89d7d1f9cd2b3c476bd5b62da8804dd247cfa99b82800507bbf8b72652074d9e",
      "std": 1
    },
    {
      "u": "rehab2",
      "h": "639b81bd15d255717affbd70e13b93d026fbaa63ba4b183982b5e2ee1cb7f17a",
      "std": 2
    },
    {
      "u": "rehab3",
      "h": "8f23f6ab9111d1b985614db9811a4964195540c4acf00c15a34c55d80a9989d1",
      "std": 3
    },
    {
      "u": "rehab4",
      "h": "40e2f055d87d4127e765e755e8bf5faa840467ffaabc4a859352871f831882ab",
      "std": 4
    },
    {
      "u": "rehab5",
      "h": "517668ba4c3b752fc06e4cc5518e492e4ad970dad2b0348167929591c4700cc1",
      "std": 5
    },
    {
      "u": "rehab6",
      "h": "586e17610a9e04a1950ee47e4d23a7cf47894697f2ae6233b285deaa4ee97b7f",
      "std": 6
    },
    {
      "u": "rehab7",
      "h": "41f66cd4dc2d14b2872406779d90d2e83ba0482752006279ec6cdb6af9f922d7",
      "std": 7
    },
    {
      "u": "rehab0",
      "h": "f62f2308f05db198cf9bddd5f2cb190cad1fb607d730fe41e38c96a057978c08",
      "admin": true
    }
  ]
};
