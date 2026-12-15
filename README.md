# كافيه ليبيرتا — منيو تفاعلي + لوحة تحكم (Firebase)

## الملفات
- `index.html` — المنيو للعملاء (نسخة مستقلة بذاتها، لا تحتاج ملفات JS/CSS خارجية).
- `admin.html` — لوحة التحكم (نسخة مستقلة بذاتها).
- `assets/` — الشعار وأيقونات التثبيت.
- `manifest.webmanifest`, `service-worker.js` — دعم التثبيت كتطبيق.
- `js/published-data.js` — بيانات احتياطية تُقرأ عند غياب Firebase.

> المزامنة بين اللوحة والمنيو تتم عبر **Firebase Firestore** في الوقت الحقيقي. لا يوجدGitHub tokenولا تصدير ولا رفع متكرر.

## الرفع على GitHub Pages
ارفع محتويات مجلد `liberta-upload-ready` كاملاً إلى الـ repo على الفرع `main`، وانتظر دقيقة.

- المنيو: `https://proheshamelsayed.github.io/cofe/`
- اللوحة: `https://proheshamelsayed.github.io/cofe/admin.html`

## إعداد Firebase (مرة واحدة)
1. أنشئ مشروعًا في https://console.firebase.google.com/ باسم `liberta-menu`.
2. أضف تطبيق ويب (أيقونة `</>`) وانسخ `firebaseConfig`.
3. أنشئ **Firestore Database** (وضع Test ثم عدّل القواعد أدناه).
4. افتح **Authentication → Users → Add user** وأنشئ حساب المسؤول بالبريد وكلمة المرور.
5. في Firestore → **Rules** ضع:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /menu/{doc} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```
ثم **Publish**. القراءة متاحة للزوار، والكتابة مقتصرة على حساب المسؤول.

## تفعيل المزامنة
1. افتح `admin.html` → سجّل الدخول بحساب Firebase.
2. **إعدادات الكافيه → المزامنة الفورية (Firebase)** → الصق `firebaseConfig` → **حفظ وتفعيل المزامنة**.
3. اضغط **رابط إعداد التابلت** وافتحه على كل جهاز مرة واحدة.
4. بعدها أي تعديل في اللوحة يظهر فورًا على كل الأجهزة.

## الأمان
- الدخول عبر Firebase Authentication (بريد + كلمة مرور)، وليس رمزًا محفوظًا في المتصفح.
- قواعد Firestore تسمح بالقراءة للجميع والكتابة للمسجلين فقط.
- لا تشارك كلمة المرور، ولا تضع بيانات سرية في المنيو (الموقع ثابت وبياناته عامة).

## نسخة احتياطية
اللوحة → **نسخة احتياطية** لتنزيل `liberta-backup.json`، و**استيراد نسخة** لاستعادته.
