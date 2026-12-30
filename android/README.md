# مُتقِن — شفرة أندرويد واللوحي

- `app/` محتوى التطبيق الكامل (HTML/CSS/JS والصور وصفحات الكتاب) يعمل دون إنترنت.
- `android/` الغلاف الأصلي: `MainActivity.java` و`ShareProvider.java` والموارد والبيانات الوصفية. مجلد `android/assets` يُولَّد عند البناء من `app/` فلا يُرفع.
- البناء الرسمي: Gradle (`build.gradle` و`settings.gradle` و`app/build.gradle`).
- بناء APK تجريبي سريع: `python3 build_apk.py` (يحتاج JDK وأدوات أندرويد في `tools/` محليًا).
- توقيع الإصدار: ضع `keystore.properties` ومفتاحك بجانب `build.gradle` محليًا؛ لا يُرفعان أبدًا.
- الاختبارات: ملفات `test*.js` في هذا المجلد.
