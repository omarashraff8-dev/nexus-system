# OMAR NAMLA HACKER 🐜

موقع مقلب بصري فقط — لوحة تحكم هاكر سينمائية للمزاح مع الأصدقاء.
**لا اختراق حقيقي، لا جمع بيانات، لا وصول للكاميرا/الميكروفون/الملفات.**

## الرابط المنشور ✅
https://omarashraff8-dev.github.io/SafehaStore/prank/

الملفات منشورة داخل مستودع `SafehaStore` على المسار `prank/` وتُخدَم عبر GitHub Pages بـ HTTPS.

### تحديث الرابط لاحقًا
```bash
# انسخ الملفات إلى prank/ ثم:
git add prank
git commit -m "Update prank page"
git push origin main
```
ثم انتظر دقيقة أو دقيقتين حتى يعاد بناء GitHub Pages. يمكن إضافة `?v=رقم` للرابط لكسر الكاش.

## الملفات
- `index.html` — الصفحة
- `styles.css` — التصميم (نيون أخضر، CRT، Glitch، Responsive)
- `script.js` — شاشة التحميل، تسلسل الرسائل، المطر الأخضر، الصوت، رفع الصورة
- `assets/background.jpg` — خلفية المانيفستو
- `assets/hooded.svg` — الشخص المقنّع فوق الخلفية

## معاينة محلية
افتح `index.html` مباشرة في المتصفح، أو شغّل خادمًا بسيطًا:

```bash
cd omar-namla-hacker
python -m http.server 8000
# أو
npx serve .
```

ثم افتح `http://localhost:8000`.

## النشر المجاني

### Netlify (الأسهل)
1. افتح https://app.netlify.com/drop
2. اسحب مجلد `omar-namla-hacker` كاملًا وأفلته.
3. انتظر ثوانٍ — ستحصل على رابط مثل `https://random-name-123.netlify.app`.
4. غيّر الاسم من **Site settings → Change site name** إلى اسم تريده، مثل `omar-namla-hacker`.

### Vercel
1. ارفع المجلد إلى مستودع GitHub جديد.
2. افتح https://vercel.com/new واستورد المستودع.
3. اضغط **Deploy** — الرابط يصبح `https://omar-namla-hacker.vercel.app`.

أو من Terminal:
```bash
npx vercel --prod
```

> كلا الموقعين يوفّران HTTPS تلقائيًا ومجانيًا.

## ملاحظات
- الأصوات اختيارية، وتُنشأ داخل المتصفح عبر Web Audio API (لا ملفات صوتية). المتصفحات تسمح بالصوت بعد أول نقرة — هذا سلوك طبيعي.
- زر **UPLOAD YOUR IMAGE** يقرأ الصورة التي تختارها ويحفظها في `localStorage` على جهازك فقط. لا تُرسل لأي سيرفر.
- زر **RESTORE DEFAULT** يعيد الخلفية الأصلية.
- الخطوط تُحمّل من Google Fonts؛ إن تعذّر ذلك يعمل الموقع بخطوط النظام بدون مشكلة.

## أفكار للتطوير
- غيّر النصوص في مصفوفة `sequence` داخل `script.js` لتخصّص المقلب بأسماء أصدقائك.
- غيّر الاسم في `index.html` و`script.js` إن أردتَ اسمًا آخر.
