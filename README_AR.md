# 🎓 SEU-Hub OS - نظام تشغيل تعليمي واقعي ومتكامل

<div align="center">

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![Status](https://img.shields.io/badge/status-production--ready-success)
![License](https://img.shields.io/badge/license-MIT-green)
![Arabic](https://img.shields.io/badge/language-Arabic-orange)

**نظام تشغيل واقعي بواجهتين احترافيتين: Desktop (Windows) و Mobile (iOS/Android)**

[التجربة المباشرة](#-التشغيل) | [المزايا](#-المزايا) | [التوثيق](#-التوثيق) | [لقطات الشاشة](#-لقطات-الشاشة)

</div>

---

## 📖 نظرة عامة

**SEU-Hub OS** هو مشروع تعليمي مفتوح المصدر يحاكي نظامي تشغيل كاملين:
- 🖥️ **Desktop OS**: واجهة Windows حديثة بنمط Fluent Design
- 📱 **Mobile OS**: واجهة جوال بنمط iOS/Android

تم تصميم النظام خصيصًا لطلاب **الجامعة السعودية الإلكترونية** ويتضمن تطبيقين مدمجين:
- 📚 [Subject Search](https://subjectsearch.tech/) - للبحث عن المواد الدراسية
- 📊 [GPA-SEU Calculator](https://fxrg.github.io/GPA-SEU/) - لحساب المعدل التراكمي

---

## ✨ المزايا

### 🖥️ نظام Desktop

<table>
<tr>
<td width="50%">

#### واجهة المستخدم
- ✅ نظام نوافذ متعدد كامل
- ✅ سحب وإفلات النوافذ
- ✅ تغيير حجم النوافذ
- ✅ تكبير/تصغير/إغلاق
- ✅ شريط مهام ديناميكي
- ✅ قائمة ابدأ مع بحث
- ✅ مركز الإشعارات
- ✅ أيقونات سطح المكتب

</td>
<td width="50%">

#### المزايا المتقدمة
- 🆕 قائمة السياق (Right-click)
- 🆕 نظام إعدادات شامل (5 أقسام)
- 🆕 وضع داكن كامل
- 🆕 تغيير حجم النص
- 🆕 إدارة التطبيقات
- 🆕 معلومات النظام
- ✅ تأثيرات Fluent Design
- ✅ Backdrop Blur

</td>
</tr>
</table>

### 📱 نظام Mobile

<table>
<tr>
<td width="50%">

#### واجهة المستخدم
- ✅ شاشة رئيسية مع Widgets
- ✅ App Grid و Dock
- ✅ شريط حالة حي
- ✅ حركات لمس (Swipe)
- ✅ Bottom Navigation
- ✅ Toast Notifications
- ✅ Page Indicators

</td>
<td width="50%">

#### المزايا المتقدمة
- 🆕 مركز التحكم (Control Center)
- 🆕 تحكم بالـ Wi-Fi & Bluetooth
- 🆕 تحكم بالسطوع والصوت
- 🆕 نظام إعدادات شامل (6 أقسام)
- 🆕 بطاقة ملف شخصي
- 🆕 وضع داكن كامل
- 🆕 عرض التخزين

</td>
</tr>
</table>

---

## 🚀 التشغيل

### الطريقة 1: مباشرة (أسهل طريقة)

```bash
# للوصول إلى صفحة الاختيار
start index.html

# أو مباشرة إلى Desktop
start desktop/index.html

# أو مباشرة إلى Mobile
start mobile/index.html
```

### الطريقة 2: خادم محلي (مستحسن)

```bash
# باستخدام Python
python -m http.server 8000
# ثم افتح: http://localhost:8000

# باستخدام Node.js
npx serve
# ثم افتح: http://localhost:3000

# باستخدام PHP
php -S localhost:8000
# ثم افتح: http://localhost:8000
```

### الطريقة 3: VS Code Live Server

1. تثبيت Extension: **Live Server**
2. انقر بزر الماوس الأيمن على `index.html`
3. اختر **"Open with Live Server"**

---

## 🎯 دليل الاستخدام السريع

### Desktop

| الميزة | كيفية الاستخدام |
|--------|-----------------|
| **فتح تطبيق** | انقر نقرًا مزدوجًا على الأيقونة في سطح المكتب |
| **قائمة ابدأ** | انقر على زر Windows في شريط المهام |
| **قائمة السياق** | انقر بزر الماوس الأيمن على سطح المكتب |
| **الإعدادات** | Start Menu → ⚙️ الإعدادات |
| **تغيير المظهر** | الإعدادات → العرض → اختر فاتح/داكن/تلقائي |
| **الإشعارات** | انقر على 🔔 في شريط المهام |

### Mobile

| الميزة | كيفية الاستخدام |
|--------|-----------------|
| **فتح تطبيق** | اضغط على أيقونة التطبيق |
| **مركز التحكم** | اسحب لأسفل من شريط الحالة |
| **الإعدادات** | اضغط على ⚙️ في Dock |
| **تغيير المظهر** | الإعدادات → العرض والمظهر → اختر الوضع |
| **الرجوع** | اسحب من اليمين أو اضغط زر الرجوع ← |
| **تفعيل Wi-Fi** | مركز التحكم → اضغط على بلاطة Wi-Fi |

---

## 📂 بنية المشروع

```
SEU-Hub/
│
├── 📄 index.html                    # صفحة اختيار المنصة
│
├── 🖥️ desktop/                      # نظام Desktop
│   ├── index.html                  # الواجهة الرئيسية
│   ├── styles.css                  # التنسيقات (20 KB)
│   └── app.js                      # المنطق البرمجي (34 KB)
│
├── 📱 mobile/                       # نظام Mobile
│   ├── index.html                  # الواجهة الرئيسية (23 KB)
│   ├── styles.css                  # التنسيقات (20 KB)
│   └── app.js                      # المنطق البرمجي (19 KB)
│
├── 🎨 shared/                       # موارد مشتركة
│   ├── colors.css                  # نظام الألوان
│   └── fonts.css                   # الخطوط العربية
│
├── 📚 docs/                         # التوثيق
│   ├── DESIGN_SYSTEM.md           # دليل نظام التصميم
│   └── USER_GUIDE.md              # دليل المستخدم
│
└── 📋 ملفات التوثيق
    ├── README_AR.md                # هذا الملف
    ├── FEATURES_V1.1.md           # المزايا الجديدة
    ├── TESTING_CHECKLIST.md       # قائمة الاختبار
    ├── FINAL_SUMMARY.md           # الملخص النهائي
    └── UPDATES.md                  # سجل التحديثات
```

---

## 🎨 نظام التصميم

### الألوان

```css
/* الألوان الأساسية */
--primary-blue: #0A6ED1;
--secondary-blue: #00B4D8;

/* تدرجات الرمادي */
--gray-50: #F7F8FA;
--gray-900: #23272F;

/* الألوان الدلالية */
--success: #16A34A;
--warning: #F59E0B;
--error: #E74C3C;
```

### الخطوط

```css
/* الخط الأساسي */
font-family: 'Noto Kufi Arabic', sans-serif;

/* الخط الثانوي */
font-family: 'Cairo', sans-serif;

/* الأحجام */
xs: 12px | sm: 14px | base: 16px | lg: 18px
xl: 24px | 2xl: 30px | 4xl: 36px
```

### Spacing (نظام 8px)

```
4px | 8px | 12px | 16px | 24px | 32px | 48px | 64px
```

---

## 🖼️ لقطات الشاشة

### Desktop

<table>
<tr>
<td><b>شاشة سطح المكتب</b><br/>نوافذ متعددة مع Start Menu</td>
<td><b>نظام الإعدادات</b><br/>5 أقسام شاملة</td>
</tr>
<tr>
<td><b>الوضع الداكن</b><br/>تصميم ليلي مريح</td>
<td><b>قائمة السياق</b><br/>وصول سريع للمزايا</td>
</tr>
</table>

### Mobile

<table>
<tr>
<td><b>الشاشة الرئيسية</b><br/>Widgets + App Grid</td>
<td><b>مركز التحكم</b><br/>تحكم سريع بالإعدادات</td>
</tr>
<tr>
<td><b>الإعدادات</b><br/>6 أقسام متكاملة</td>
<td><b>الوضع الداكن</b><br/>تصميم ليلي iOS-like</td>
</tr>
</table>

---

## 📊 الإحصائيات

<div align="center">

| المقياس | القيمة |
|--------|--------|
| **حجم المشروع** | 257 KB |
| **عدد الملفات** | 26 ملف |
| **أسطر الكود** | 10,500+ |
| **المزايا** | 50+ ميزة |
| **التطبيقات** | 2 تطبيق |
| **اللغات** | HTML, CSS, JS |
| **المتصفحات** | جميع المتصفحات الحديثة |
| **الأجهزة** | Desktop, Tablet, Mobile |

</div>

---

## 🔧 التقنيات

- **HTML5**: بنية دلالية حديثة
- **CSS3**: Variables, Grid, Flexbox, Animations
- **JavaScript ES6+**: Classes, Modules, Async/Await
- **Google Fonts**: خطوط عربية احترافية
- **PWA**: تطبيق ويب تقدمي

---

## 📚 التوثيق

| الملف | الوصف | الحجم |
|------|-------|-------|
| [README_AR.md](README_AR.md) | دليل عام بالعربية | 6 KB |
| [FEATURES_V1.1.md](FEATURES_V1.1.md) | المزايا الجديدة مفصلة | 15 KB |
| [TESTING_CHECKLIST.md](TESTING_CHECKLIST.md) | قائمة اختبار شاملة | 8 KB |
| [FINAL_SUMMARY.md](FINAL_SUMMARY.md) | ملخص نهائي كامل | 11 KB |
| [UPDATES.md](UPDATES.md) | سجل التحديثات | 10 KB |
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | دليل نظام التصميم | 10 KB |
| [USER_GUIDE.md](docs/USER_GUIDE.md) | دليل المستخدم | 9 KB |

---

## ✅ ما تم إنجازه

### v1.1.0 (الإصدار الحالي)

#### Desktop
- [x] نظام إعدادات شامل (5 أقسام)
- [x] قائمة السياق (Context Menu)
- [x] وضع داكن كامل
- [x] تأثيرات Fluent Design
- [x] Backdrop Blur
- [x] Multi-layer Shadows

#### Mobile
- [x] مركز التحكم (Control Center)
- [x] نظام إعدادات شامل (6 أقسام)
- [x] وضع داكن كامل
- [x] تأثيرات iOS-like
- [x] Touch Feedback
- [x] Smooth Animations

---

## 🚀 المستقبل (v2.0)

### مخطط له
- [ ] File Explorer
- [ ] Web Browser
- [ ] Calendar App
- [ ] Notes App
- [ ] أصوات النظام
- [ ] Wallpapers مخصصة
- [ ] Cloud Sync
- [ ] App Store
- [ ] Window Snapping
- [ ] Virtual Desktops

---

## 🤝 المساهمة

نرحب بجميع المساهمات!

```bash
# 1. Fork المشروع
# 2. إنشاء فرع جديد
git checkout -b feature/amazing-feature

# 3. Commit التغييرات
git commit -m 'Add amazing feature'

# 4. Push إلى الفرع
git push origin feature/amazing-feature

# 5. فتح Pull Request
```

---

## 📄 الترخيص

هذا المشروع مرخص تحت **MIT License** - مفتوح المصدر للاستخدام التعليمي والتجاري.

---

## 👥 الفريق

- **المطور الرئيسي**: SEU-Hub Team
- **التصميم**: Fluent Design Inspired
- **الجامعة**: الجامعة السعودية الإلكترونية
- **الدولة**: المملكة العربية السعودية 🇸🇦

---

## 📞 التواصل

- **GitHub**: [@SEU-Hub](#)
- **Email**: seu-hub@example.com
- **الموقع**: [SEU-Hub.com](#)

---

## 🙏 شكر وتقدير

- الجامعة السعودية الإلكترونية
- فريق Subject Search
- فريق GPA-SEU
- مجتمع المطورين العرب
- Microsoft Fluent Design Team
- جميع المساهمين

---

<div align="center">

## 🎉 جاهز للاستخدام!

[![Try It Now](https://img.shields.io/badge/Try%20It-Now-success?style=for-the-badge)](index.html)
[![Download](https://img.shields.io/badge/Download-ZIP-blue?style=for-the-badge)](#)
[![Star](https://img.shields.io/badge/Star-This%20Repo-yellow?style=for-the-badge)](#)

---

**صُمم بـ ❤️ لطلاب الجامعة السعودية الإلكترونية**

الإصدار: v1.1.0 | تاريخ الإصدار: 5 نوفمبر 2025

</div>
