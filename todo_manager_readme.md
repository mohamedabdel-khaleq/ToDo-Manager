# 📝 ToDo Manager

تطبيق **ToDo Manager** هو تطبيق ويب بسيط لإدارة المهام (CRUD) مبني باستخدام **Node.js + Express.js** للـ Backend، و **HTML/CSS/JavaScript** للـ Frontend.  
يمكن من خلاله إضافة مهام جديدة، تعديلها، وضعها كمكتملة أو غير مكتملة، وحذفها بشكل سهل وبواجهة تفاعلية.

## 🚀 المميزات
- إضافة مهام جديدة مع التحقق من المدخلات.
- عرض جميع المهام مع حالة (مكتملة ✅ / غير مكتملة ❌).
- تعديل عنوان المهمة.
- تحديد المهمة كمكتملة أو التراجع عنها.
- حذف مهمة.
- تحديث فوري للواجهة بعد أي عملية (Real-time updates).
- دعم الوضع الفاتح والمظلم تلقائياً.
- تنبيهات عند حدوث خطأ (Error Handling).

## 📂 هيكل المجلدات (Folder Structure)

```
todo-manager/
│
├── backend/               # خادم Node.js + Express
│   ├── package.json
│   ├── server.js
│
├── frontend/              # واجهة المستخدم (UI)
│   ├── index.html
│   ├── style.css
│   ├── app.js
│
└── README.md
```

## المتطلبات (Requirements)
- Node.js (v18 أو أحدث).
- npm (مدير الحزم).


## تثبيت المشروع (Installation)

### 1. تثبيت الحزم
ادخل على مجلد الـ backend وثبّت Express و CORS:
```bash
cd backend
npm install express cors
```

### 2. تشغيل الخادم (Backend)
```bash
npm start
```
> سيتم تشغيل الخادم على `http://localhost:3000`

### 3. فتح الواجهة (Frontend)
- افتح ملف `frontend/index.html` مباشرة في المتصفح.  
- ستظهر واجهة التطبيق وتتصل بالـ API.

## REST API Endpoints

| Endpoint       | Method | الوصف                          | Status |
|-|--|--|--|
| `/tasks`       | GET    | جلب كل المهام                  | 200    |
| `/tasks`       | POST   | إضافة مهمة جديدة               | 201    |
| `/tasks/:id`   | PUT    | تحديث مهمة (العنوان أو الحالة) | 200    |
| `/tasks/:id`   | DELETE | حذف مهمة                       | 204    |

## أمثلة على الاستخدام

### إضافة مهمة جديدة (POST)
```json
{
  "title": "Learn Node.js"
}
```

### تحديث حالة مهمة (PUT)
```json
{
  "completed": true
}
```

## 🎨 لقطات من الواجهة

- المهام المكتملة تظهر باللون الأخضر مع خط مشطوب.  
- المهام غير المكتملة تظهر باللون الأحمر.  
- يدعم الوضع المظلم تلقائياً (dark mode).  


## المطور
تم تطوير هذا المشروع كجزء من **تدريب عملي على Node.js و Express.js**.