# Login + Products

Oddiy full-stack veb-ilova: foydalanuvchi tizimga kiradi, token oladi va shu token orqali himoyalangan mahsulotlar ro'yxatini ko'radi.

## Papka tuzilmasi

```text
login-products/
├── backend/
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── pages/
│           ├── login.jsx
│           └── products.jsx
└── README.md
```

## Ishga tushirish

> **Eslatma:** Ilova to'liq ishlashi uchun backend va frontend serverlari bir vaqtda, **ikkita alohida terminalda** ishlab turishi kerak.

### 1. Backend (port 5000)

```bash
cd backend
npm install
npm start
```

Server `http://localhost:5000` manzilida ishga tushadi.

### 2. Frontend (port 5173)

Yangi terminal oching va quyidagilarni bajaring:

```bash
cd frontend
npm install
npm run dev
```

Ilova `http://localhost:5173` manzilida ochiladi.

## Test login ma'lumotlari

- **Email:** `test@gmail.com`
- **Parol:** `123`
