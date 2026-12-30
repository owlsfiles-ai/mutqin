# أرشفة مُتقِن والوافي في محركات البحث

المنشور حيًا:
- الدليل: https://owlsfiles-ai.github.io/mutqin/blog/mubarat-education-morocco.html
- خريطة الموقع الجامعة (74 رابطًا): https://owlsfiles-ai.github.io/mutqin/sitemap.xml
  تُبنى بـ `python3 tools/build_sitemap.py` بعد توليد المدونة.
- أُرسلت الروابط الـ74 إلى IndexNow (Bing وapi.indexnow.org) في 2026-12-30 وقُبلت (200).

## الأرشفة التلقائية للنسخ المستقبلية
- `tools/build_sitemap.py` يكتشف تلقائيًا كل صفحة عامة في الجذر و`web/` و`blog/`
  (يستبعد 404 وnoindex، ويحترم canonical، وlastmod من آخر التزام Git)،
  فأي درس أو صفحة أو نسخة مستقبلية تدخل الخريطة دون تعديل يدوي.
- `tools/indexnow_submit.py` يرسل كل روابط الخريطة إلى IndexNow
  (api.indexnow.org وBing وYandex؛ البروتوكول مشترك مع Naver وSeznam وغيرهما).
- سير العمل `.github/workflows/seo-indexnow.yml` يشغّلهما تلقائيًا عند:
  كل دفع إلى main يمس الصفحات، وكل إصدار منشور (النسخ المستقبلية)،
  وأسبوعيًا، ويدويًا عند الطلب؛ ويطلب أيضًا حفظ لقطة المستودع في Software Heritage.
- روابط github.com نفسها لا يقبلها IndexNow (شرط تطابق النطاق مع ملف المفتاح)؛
  محركات البحث تفهرس المستودع والإصدارات مباشرة عبر وصف المستودع ومواضيعه وروابطه.

تنبيه بنيوي: robots.txt داخل /mutqin/ لا يقرأه Google (يقرأ جذر النطاق فقط)،
لذلك إرسال خريطة الموقع من Search Console هو الطريق الموثوق لـGoogle.

## خطوة حمزة الوحيدة المتبقية: Google Search Console
1. افتح https://search.google.com/search-console بحسابك.
2. أضف خاصية «بادئة عنوان URL»: https://owlsfiles-ai.github.io/mutqin/
3. اختر التحقق بملف HTML، وأرسل اسم الملف ومحتواه لحُميد ليرفعه في جذر المستودع،
   أو اختر وسم HTML وأرسل الوسم ليُضاف إلى الصفحة الرئيسة. لا ترسل كلمة المرور.
4. بعد التحقق: خرائط الموقع ← أضف sitemap.xml، ثم فحص عنوان URL للدليل واطلب الفهرسة.
5. اختياريًا: Bing Webmaster Tools يستورد الخاصية من Search Console مباشرة.

التصدر لا يُضمن ولا يكون فوريًا؛ الفهرسة أيام إلى أسابيع، والترتيب يبنيه المحتوى
والروابط (يوتيوب وواتساب والمدونة المرآة) وحداثة الدروس.
