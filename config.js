/* ==========================================================================
   جودة الرحاب — ملف الإعداد الوحيد (تعديله على GitHub مباشرة، من غير إعادة بناء)
   mode: 'local' = الإرسالات على جهاز اللي بيرفع (تجريبي)
         'firebase' = الإرسالات بتتوصل للوحة الإدارة
   adminName: اسم يظهر على لوحة الإدارة (فاضي = «الإدارة»)
   qoCanApprove: مسئول الجودة يوافق بنفسه (true) أو يرشّح للمدير (false)
   accounts: حسابات الدخول: ٧ مسئولين (q1..q7) + مسئول الجودة + المدير
   ========================================================================== */
window.QF_CONFIG = {
  "mode": "local",
  "adminName": "",
  "appsScript": {
    "url": ""
  },
  "firebase": {
    "apiKey": "",
    "projectId": "",
    "bucket": ""
  },
  "maxPhotos": 5,
  "allowRepeat": true,
  "photoMaxSide": 1000,
  "photoQuality": 0.7,
  "accounts": [
    {
      "u": "mrbasem2781989@gmail.com",
      "p": "qnh2qs",
      "admin": true,
      "name": "المدير"
    },
    {
      "u": "q1",
      "p": "47eemt",
      "std": 1,
      "name": "مسئول المعيار 1"
    },
    {
      "u": "q2",
      "p": "w4gwne",
      "std": 2,
      "name": "مسئول المعيار 2"
    },
    {
      "u": "q3",
      "p": "a2km4h",
      "std": 3,
      "name": "مسئول المعيار 3"
    },
    {
      "u": "q4",
      "p": "kmnug3",
      "std": 4,
      "name": "مسئول المعيار 4"
    },
    {
      "u": "q5",
      "p": "vp9xz4",
      "std": 5,
      "name": "مسئول المعيار 5"
    },
    {
      "u": "q6",
      "p": "hs8mzg",
      "std": 6,
      "name": "مسئول المعيار 6"
    },
    {
      "u": "q7",
      "p": "6cgqj7",
      "std": 7,
      "name": "مسئول المعيار 7"
    },
    {
      "u": "quality",
      "p": "y6wabz",
      "qo": true,
      "name": "مسئول الجودة"
    }
  ],
  "qoCanApprove": true
};
