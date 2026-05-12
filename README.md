# نظام إدارة المشتريات والعهد

نظام ERP احترافي لإدارة المشتريات والعهد باستخدام Next.js 14 و Notion API.

## 📋 المميزات

✅ **واجهة عربية كاملة** - دعم RTL وخطوط عربية احترافية
✅ **إدارة المشتريات** - إضافة وتتبع العمليات
✅ **تقفيل العهدة** - إغلاق العمليات المفتوحة
✅ **تقارير مفصلة** - البحث والتصفية والطباعة
✅ **تكامل Notion** - تخزين البيانات في Notion
✅ **واجهة حديثة** - تصميم احترافي مع Tailwind CSS

## 🚀 البدء السريع

### المتطلبات

- Node.js 18+ 
- npm أو yarn
- حساب Notion مع API token

### التثبيت

1. **استنساخ المشروع**
```bash
cd erp-system
```

2. **تثبيت المتطلبات**
```bash
npm install
```

3. **إعداد متغيرات البيئة**
```bash
cp .env.local.example .env.local
```

ثم عدّل `.env.local` وأضف:
```
NEXT_PUBLIC_NOTION_TOKEN=your_notion_token
NEXT_PUBLIC_NOTION_DATABASE_ID=your_database_id
```

### الحصول على Notion Token و Database ID

1. **الحصول على Token:**
   - اذهب إلى https://www.notion.so/my-integrations
   - انقر على "Create new integration"
   - أعط اسماً للتطبيق واختر الحساب
   - انسخ "Internal Integration Token"

2. **الحصول على Database ID:**
   - افتح قاعدة البيانات في Notion
   - انسخ الرقم من URL بعد `notion.so/`
   - مثال: `abc123def456ghi789`

3. **ربط الـ Integration:**
   - افتح قاعدة البيانات
   - اذهب إلى "Add connections" في الجزء العلوي
   - ابحث عن اسم التطبيق الذي أنشأته وأضفه

### تشغيل المشروع

```bash
npm run dev
```

ثم افتح http://localhost:3000 في المتصفح

## 📁 هيكل المشروع

```
erp-system/
├── app/
│   ├── api/
│   │   ├── purchases/route.ts      # API المشتريات
│   │   └── custody/route.ts        # API تقفيل العهدة
│   ├── purchases/page.tsx          # صفحة إضافة مشتريات
│   ├── custody/page.tsx            # صفحة تقفيل العهدة
│   ├── reports/page.tsx            # صفحة التقارير
│   ├── layout.tsx                  # Layout الرئيسي
│   └── page.tsx                    # Dashboard
├── components/
│   ├── Sidebar.tsx                 # القائمة الجانبية
│   ├── PurchaseForm.tsx            # نموذج المشتريات
│   ├── CustodyLock.tsx             # مكون تقفيل العهدة
│   └── PurchaseReport.tsx          # مكون التقارير
├── lib/
│   └── notion.ts                   # Notion API wrapper
├── .env.local                      # متغيرات البيئة
└── package.json
```

## 🔧 البناء والنشر

### البناء المحلي
```bash
npm run build
npm start
```

### النشر على Vercel

1. ادفع الكود إلى GitHub
2. اذهب إلى https://vercel.com
3. استورد المشروع
4. أضف متغيرات البيئة:
   - `NEXT_PUBLIC_NOTION_TOKEN`
   - `NEXT_PUBLIC_NOTION_DATABASE_ID`
5. انقر على Deploy

## 📊 هيكل قاعدة البيانات (Notion)

يجب أن تحتوي قاعدة البيانات على الأعمدة التالية:

| الحقل | النوع | الملاحظات |
|------|------|----------|
| التاريخ | Date | تاريخ الملف |
| مورد العهدة | Select | قائمة المورّدين |
| قيمة العهدة | Number | المبلغ الأولي |
| المشتريات | Text | وصف المشتريات |
| اسم التاجر | Text | اسم المتعهد |
| طلب الشراء | Text | رقم الطلب |
| رقم الفاتورة | Text | رقم الفاتورة |
| رقم إذن الدخول | Text | رقم الإذن |
| الإجمالي/المصروف | Number | إجمالي المصروف |
| المصروف | Number | المبلغ المستخدم |
| المتبقي | Formula | `prop("قيمة العهدة") - prop("الإجمالي/المصروف")` |
| ملاحظات | Text | ملاحظات إضافية |
| الحالة | Select | Open, Closed |

## 🎨 التخصيص

### الألوان
عدّل `tailwind.config.ts`:
```typescript
colors: {
  primary: '#2563eb',
  secondary: '#64748b',
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
}
```

### الخطوط العربية
عدّل `app/layout.tsx`:
```typescript
// غيّر من Cairo إلى أي خط عربي آخر
```

### قائمة المورّدين
عدّل `PROVIDERS` في المكونات:
```typescript
const PROVIDERS = ['مورد1', 'مورد2', 'مورد3']
```

## 🐛 استكشاف الأخطاء

### مشكلة: "Database not found"
- تأكد من `NOTION_DATABASE_ID` صحيح
- تأكد من ربط Integration بقاعدة البيانات

### مشكلة: "Invalid token"
- تحقق من `NOTION_TOKEN` صحيح
- تأكد من عدم انتهاء صلاحية التوكن

### مشكلة: الصفحة لا تحمل البيانات
- افتح DevTools (F12)
- تحقق من Console للأخطاء
- تحقق من Network تحميل API

## 📝 الترخيص

MIT License - استخدم بحرية

## 📧 الدعم

للمساعدة والاستفسارات، تواصل عبر البريد الإلكتروني.

---

**آخر تحديث**: 2024
