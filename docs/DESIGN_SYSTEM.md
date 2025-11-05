# SEU-Hub Design System

## 🎨 نظام التصميم الشامل

### نظرة عامة
نظام تصميم متكامل لواجهة نظام تشغيل Windows وواجهة جوال حديثة، مصمم خصيصًا للطلاب مع دعم كامل للغة العربية و RTL.

---

## 📐 المبادئ الأساسية

### 1. البساطة والوضوح
- واجهات نظيفة وواضحة
- تسلسل هرمي معلوماتي واضح
- تقليل التشتت البصري

### 2. التناسق
- استخدام متسق للألوان والخطوط
- أنماط تفاعلية موحدة
- تجربة متسقة عبر المنصات

### 3. إمكانية الوصول
- Contrast ratios متوافقة مع WCAG 2.1
- دعم كامل للوحة المفاتيح
- نصوص واضحة وقابلة للقراءة

---

## 🎨 الألوان (Color Palette)

### الألوان الأساسية (Primary Colors)
```css
--primary-blue: #0A6ED1        /* اللون الأساسي - الأزرق */
--primary-blue-dark: #055AAB   /* للحالات النشطة */
--primary-blue-light: #3B8DE0  /* للخلفيات الفاتحة */
--primary-blue-hover: #0960B8  /* عند التمرير */
```

**الاستخدام:**
- أزرار العمل الرئيسية
- الروابط التفاعلية
- التركيز والتحديد
- شريط المهام النشط

### الألوان المحايدة (Neutral Colors)
```css
--gray-50: #FAFBFC    /* خلفيات فاتحة جدًا */
--gray-100: #F3F4F6   /* الخلفية الأساسية */
--gray-200: #E6E7EB   /* الحدود */
--gray-300: #D1D3D9   /* حدود أغمق */
--gray-400: #9EA2AD   /* نص ثانوي غير نشط */
--gray-500: #6B7280   /* نص ثانوي */
--gray-600: #555A66   /* نص ثانوي داكن */
--gray-700: #3F4450   /* عناصر داكنة */
--gray-800: #2A2D36   /* شريط المهام */
--gray-900: #0B0B0B   /* النص الأساسي */
```

### الألوان الدلالية (Semantic Colors)
```css
/* Success - النجاح */
--success: #16A34A
--success-light: #22C55E
--success-dark: #15803D

/* Warning - التحذير */
--warning: #F59E0B
--warning-light: #FBBF24
--warning-dark: #D97706

/* Error - الخطأ */
--error: #DC2626
--error-light: #EF4444
--error-dark: #B91C1C

/* Info - المعلومات */
--info: #0EA5E9
--info-light: #38BDF8
--info-dark: #0284C7
```

### ألوان التطبيقات (App Accents)
```css
--accent-subject-search: #0A6ED1  /* Subject Search */
--accent-gpa: #16A34A             /* GPA Calculator */
--accent-settings: #6B7280        /* Settings */
```

---

## 📝 الخطوط (Typography)

### عائلات الخطوط
```css
/* الأساسي */
font-family: 'Segoe UI', 'Noto Kufi Arabic', 'Cairo', Tahoma, sans-serif;

/* عربي خالص */
font-family: 'Noto Kufi Arabic', 'Cairo', 'Segoe UI', sans-serif;

/* Monospace للكود */
font-family: 'Cascadia Code', 'Consolas', 'Courier New', monospace;
```

### أحجام الخطوط
| الحجم | القيمة | الاستخدام |
|-------|--------|-----------|
| XS | 12px (0.75rem) | Captions, labels صغيرة |
| SM | 14px (0.875rem) | النص الأساسي، الأزرار |
| Base | 16px (1rem) | النص الافتراضي |
| LG | 18px (1.125rem) | العناوين الصغيرة |
| XL | 20px (1.25rem) | العناوين المتوسطة |
| 2XL | 24px (1.5rem) | العناوين الكبيرة |
| 3XL | 30px (1.875rem) | عناوين الصفحات |
| 4XL | 36px (2.25rem) | العناوين الرئيسية |

### أوزان الخطوط
```css
--font-weight-light: 300      /* نصوص خفيفة */
--font-weight-normal: 400     /* النص الافتراضي */
--font-weight-medium: 500     /* تمييز خفيف */
--font-weight-semibold: 600   /* العناوين الفرعية */
--font-weight-bold: 700       /* العناوين الرئيسية */
```

### ارتفاعات الأسطر
```css
--line-height-tight: 1.25     /* للعناوين */
--line-height-normal: 1.5     /* للنص الأساسي */
--line-height-relaxed: 1.75   /* للفقرات الطويلة */
--line-height-loose: 2        /* للنصوص الكبيرة */
```

---

## 📏 المسافات والتخطيط (Spacing & Layout)

### نظام المسافات (8px base)
```
4px  = 0.5x
8px  = 1x   (الوحدة الأساسية)
12px = 1.5x
16px = 2x
24px = 3x
32px = 4x
48px = 6x
64px = 8x
```

### الشبكة (Grid System)

#### Desktop
- **Columns:** 12 عمود
- **Gutter:** 24px
- **Max Width:** 1280px
- **Margins:** 32px

#### Mobile
- **Columns:** 4 أعمدة
- **Gutter:** 16px
- **Margins:** 16px

### نقاط التوقف (Breakpoints)
```css
/* Mobile First */
xs: 0px      /* أجهزة صغيرة جدًا */
sm: 375px    /* هواتف قياسية */
md: 768px    /* أجهزة لوحية */
lg: 1024px   /* حواسيب محمولة صغيرة */
xl: 1280px   /* شاشات كبيرة */
2xl: 1920px  /* شاشات عالية الدقة */
```

---

## 🔲 المكونات (Components)

### Buttons (الأزرار)

#### Primary Button
```css
background: var(--primary-blue);
color: white;
padding: 10px 20px;
border-radius: 4px;
font-size: 14px;
font-weight: 600;
min-height: 40px;
```

#### Secondary Button
```css
background: transparent;
color: var(--primary-blue);
border: 2px solid var(--primary-blue);
padding: 10px 20px;
border-radius: 4px;
```

#### Icon Button
```css
width: 40px;
height: 40px;
border-radius: 50%;
background: transparent;
```

### Input Fields (حقول الإدخال)
```css
padding: 10px 16px;
border: 2px solid var(--border-light);
border-radius: 4px;
font-size: 14px;
min-height: 44px;

/* Focus State */
border-color: var(--primary-blue);
outline: none;
box-shadow: 0 0 0 3px rgba(10, 110, 209, 0.1);
```

### Cards (البطاقات)
```css
background: var(--surface-primary);
border: 1px solid var(--border-light);
border-radius: 8px;
padding: 16px;
box-shadow: var(--shadow-sm);
```

### Windows (النوافذ)
```css
background: white;
border-radius: 8px;
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
min-width: 400px;
min-height: 300px;

/* Window Chrome */
height: 40px;
background: white;
border-bottom: 1px solid var(--border-light);
```

---

## 🎭 الظلال (Shadows)

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
--window-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
```

---

## 🔄 الانتقالات والحركة (Transitions & Animations)

### مدد الانتقال
```css
--transition-fast: 150ms
--transition-normal: 250ms
--transition-slow: 350ms
```

### Easing Functions
```css
ease-out: cubic-bezier(0, 0, 0.2, 1)     /* للدخول */
ease-in: cubic-bezier(0.4, 0, 1, 1)      /* للخروج */
ease-in-out: cubic-bezier(0.4, 0, 0.2, 1) /* للحركات الكاملة */
```

### أمثلة الحركة
```css
/* Hover على الأزرار */
transition: background-color 0.2s ease-out;

/* فتح القوائم */
animation: slideUp 0.3s ease-out;

/* Fade in */
animation: fadeIn 0.3s ease-out;
```

---

## 📱 الأيقونات (Icons)

### أحجام الأيقونات
- **Desktop:** 16px, 20px, 24px, 32px, 48px
- **Mobile:** 20px, 24px, 32px, 48px, 56px

### نمط الأيقونات
- **Style:** Line icons (محيطية)
- **Stroke Width:** 2px
- **Format:** SVG (مفضل)، PNG @2x @3x

### ألوان الأيقونات
```css
/* Default */
color: var(--text-secondary);

/* Active */
color: var(--primary-blue);

/* Disabled */
color: var(--text-disabled);
opacity: 0.5;
```

---

## ♿ إمكانية الوصول (Accessibility)

### Contrast Ratios
- **نص عادي:** ≥ 4.5:1
- **نص كبير (18px+):** ≥ 3:1
- **عناصر واجهة المستخدم:** ≥ 3:1

### Focus States
```css
outline: 2px solid var(--primary-blue);
outline-offset: 2px;
border-radius: 4px;
```

### Touch Targets (أهداف اللمس)
- **الحد الأدنى:** 44x44 dp (iOS)، 48x48 dp (Android)
- **المفضل:** 56x56 dp

### ARIA Labels
```html
<button aria-label="إغلاق النافذة">
  <svg>...</svg>
</button>
```

---

## 🌐 دعم RTL (Right-to-Left)

### CSS Properties
```css
[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

/* استخدم logical properties */
margin-inline-start: 16px;  /* بدلاً من margin-left */
padding-inline-end: 16px;   /* بدلاً من padding-right */
```

### قواعد عامة
- استخدم `start` و `end` بدلاً من `left` و `right`
- اقلب الأيقونات الاتجاهية (السهام)
- احرص على أن تكون الخطوط تدعم العربية بشكل كامل

---

## 🎯 أفضل الممارسات (Best Practices)

### الأداء
- استخدم CSS Variables للألوان
- قلل من استخدام box-shadow الثقيل
- استخدم `transform` و `opacity` للحركات

### الصيانة
- التزم بنظام التسمية الواضح
- استخدم design tokens
- وثق أي تعديلات على النظام

### التصميم
- ابدأ من Mobile First
- اختبر على أجهزة حقيقية
- راعِ إمكانية الوصول من البداية

---

## 📦 التصدير والاستخدام

### Design Tokens (JSON)
```json
{
  "colors": {
    "primary": "#0A6ED1",
    "success": "#16A34A",
    "error": "#DC2626"
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px"
  }
}
```

### Figma/Sketch
- استورد ملف الألوان كـ Color Styles
- استورد الخطوط كـ Text Styles
- استخدم Components للعناصر المتكررة

---

## 🔄 التحديثات
**الإصدار:** 1.0.0  
**التاريخ:** نوفمبر 2025  
**التغييرات:** الإصدار الأول

---

## 📞 الدعم والمساهمة
للاستفسارات أو الإضافات على نظام التصميم، راجع [GitHub Repository](https://github.com).
