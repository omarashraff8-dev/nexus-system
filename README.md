# NEXUS SYSTEM 🐜

موقع مقلب بصري فقط — لوحة تحكم هاكر سينمائية للمزاح مع الأصدقاء.
**لا اختراق حقيقي، لا جمع بيانات، لا وصول للكاميرا/الميكروفون/الملفات.**

## الرابط المنشور ✅
https://omarashraff8-dev.github.io/nexus-system/

مستودع مستقل تمامًا عن مشروع NEXUS AI ومشروع SafehaStore، ومنشور عبر GitHub Pages بـ HTTPS.

## الملفات
- `index.html` — الصفحة
- `styles.css` — التصميم (نيون أخضر، CRT، Glitch، Responsive)
- `script.js` — شاشة التحميل، تسلسل الرسائل، المطر الأخضر، الصوت، رفع الصورة
- `assets/background.jpg` — خلفية المانيفستو
- `assets/hooded.svg` — الشخص المقنّع فوق الخلفية

## المعاينة المحلية
```bash
cd nexus-system
npx serve .
```

## التحديث والنشر
```bash
git add -A
git commit -m "update"
git push origin main
```
انتظر دقيقة أو دقيقتين حتى يعاد بناء GitHub Pages. لكسر الكاش أضف `?v=2` للرابط.

## ملاحظات
- الأصوات اختيارية وتُنشأ داخل المتصفح عبر Web Audio API.
- زر UPLOAD يقرأ الصورة محليًا ويحفظها في `localStorage` على جهازك فقط.
- متوافق مع روابط `?img=<رابط صورة>` و `?code=<نص>`.
