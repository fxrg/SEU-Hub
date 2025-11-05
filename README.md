# SEU-Hub - نظام تشغيل Windows و Mobile متكامل

## 📋 نظرة عامة
مشروع واجهة مستخدم متكاملة تحاكي نظام تشغيل Windows Desktop وواجهة نظام جوال، تتضمن تطبيقات:
- **Subject Search** - تطبيق البحث عن المواد الدراسية (https://subjectsearch.tech/)
- **GPA-SEU** - حاسبة المعدل التراكمي (https://fxrg.github.io/GPA-SEU/)

## 🎨 المزايا
- ✅ واجهة Windows حديثة بنمط Fluent Design
- ✅ دعم كامل للغة العربية و RTL
- ✅ نظام نوافذ متعددة قابلة للتحريك وتغيير الحجم
- ✅ واجهة جوال PWA-ready مع تجربة نظام تشغيل جوال
- ✅ تصميم responsive يعمل على جميع الشاشات
- ✅ قابل للتطوير إلى Electron أو PWA

## 📁 هيكل المشروع
```
SEU-Hub/
├── desktop/
│   ├── index.html          # واجهة سطح المكتب
│   ├── styles.css          # تنسيقات سطح المكتب
│   └── app.js              # منطق التطبيق
├── mobile/
│   ├── index.html          # واجهة الجوال
│   ├── styles.css          # تنسيقات الجوال
│   └── app.js              # منطق تطبيق الجوال
├── shared/
│   ├── colors.css          # نظام الألوان المشترك
│   ├── fonts.css           # الخطوط
│   └── icons.svg           # أيقونات SVG
├── assets/
│   ├── icons/              # أيقونات PNG/SVG
│   ├── backgrounds/        # خلفيات
│   └── screenshots/        # لقطات الشاشة
├── docs/
│   ├── DESIGN_SYSTEM.md    # دليل نظام التصميم
│   └── API.md              # توثيق API
└── README.md               # هذا الملف
```

## 🚀 البدء السريع

### تشغيل محلي
1. افتح مجلد المشروع
2. لعرض نسخة سطح المكتب:
   ```
   افتح `desktop/index.html` في المتصفح
   ```
3. لعرض نسخة الجوال:
   ```
   افتح `mobile/index.html` في المتصفح
   ```

### تشغيل مع Server محلي (مستحسن)
```powershell
# إذا كان لديك Python
python -m http.server 8000

# أو Node.js
npx serve

# ثم افتح:
# http://localhost:8000/desktop/
# http://localhost:8000/mobile/
```

## 🎯 الخصائص الرئيسية

### واجهة سطح المكتب
- **شريط المهام (Taskbar)**: قائمة ابدأ، بحث، أيقونات التطبيقات، منطقة الإشعارات
- **قائمة ابدأ**: اختصارات سريعة للتطبيقات وبحث متقدم
- **نوافذ قابلة للتحريك**: Drag & Drop، تغيير الحجم، Minimize/Maximize/Close
- **تعدد النوافذ**: فتح عدة نوافذ لنفس التطبيق أو تطبيقات مختلفة
- **إشعارات**: مركز إشعارات مع تنبيهات تفاعلية

### واجهة الجوال
- **شاشة رئيسية**: شبكة أيقونات مع Dock سفلي
- **شريط الحالة**: الوقت، البطارية، الشبكة
- **إيماءات اللمس**: Swipe, Long-press, Pull-to-refresh
- **Bottom Navigation**: تنقل سريع بين الأقسام
- **PWA Support**: قابل للتثبيت على الشاشة الرئيسية

## 🎨 نظام التصميم

### الألوان
- **Primary Blue**: #0A6ED1
- **Primary Dark**: #055AAB
- **Surface**: #FFFFFF
- **Background**: #F3F4F6
- **Text Primary**: #0B0B0B
- **Text Secondary**: #555A66

### الخطوط
- **Desktop**: Segoe UI, Tahoma
- **Arabic**: Noto Kufi Arabic, Cairo
- **Sizes**: Headline 18-20px, Body 14px, Small 12px

### Spacing
- Base unit: 8px
- Grid: 12 columns (desktop), 4 columns (mobile)

## 🔧 التخصيص

### تغيير الألوان
عدّل ملف `shared/colors.css`:
```css
:root {
  --primary-color: #0A6ED1;
  --background-color: #F3F4F6;
  /* ... */
}
```

### إضافة تطبيق جديد
1. أضف أيقونة في `assets/icons/`
2. أنشئ نافذة جديدة في `desktop/app.js`
3. أضف المحتوى في iframe أو component

## 📱 PWA Support

لتحويل المشروع إلى PWA:
1. أضف `manifest.json`
2. أنشئ Service Worker
3. أضف أيقونات بمقاسات متعددة
4. فعّل HTTPS

## 🔨 التطوير إلى Electron

```javascript
// main.js
const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      nodeIntegration: true
    }
  });
  
  win.loadFile('desktop/index.html');
});
```

## 📊 متطلبات التشغيل
- متصفح حديث يدعم CSS Grid و Flexbox
- دقة شاشة: 1280x720 أو أعلى (Desktop)
- دقة شاشة: 375x667 أو أعلى (Mobile)

## 🤝 المساهمة
المشروع مفتوح للتطوير والتحسين. يمكنك:
- إضافة تطبيقات جديدة
- تحسين التصميم والأداء
- ترجمة للغات أخرى
- إضافة مزايا جديدة

## 📄 الترخيص
MIT License - يمكنك استخدام المشروع لأي غرض

## 📞 الدعم
للاستفسارات والدعم، تواصل عبر GitHub Issues

---
صُمم بـ ❤️ للطلاب
