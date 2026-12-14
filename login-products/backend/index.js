import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;
const VALID_TOKEN = "my-token-123";

const USERS = [{ name: "Test User", email: "test@gmail.com", password: "123" }];

const PRODUCTS = [
  {
    id: 1,
    title: "Phone",
    price: 500,
    category: "Smartfon",
    description: "Tezkor protsessor va yuqori sifatli kamera",
  },
  {
    id: 2,
    title: "Laptop",
    price: 1200,
    category: "Noutbuk",
    description: "Ish va dasturlash uchun kuchli noutbuk",
  },
  {
    id: 3,
    title: "Headphones",
    price: 150,
    category: "Audio",
    description: "Shovqinni kamaytiruvchi simsiz quloqchin",
  },
  {
    id: 4,
    title: "Smart Watch",
    price: 250,
    category: "Aksessuar",
    description: "Sog'liq va bildirishnomalar uchun aqlli soat",
  },
  {
    id: 5,
    title: "Tablet",
    price: 650,
    category: "Planshet",
    description: "Yorqin ekranli va yengil planshet",
  },
  {
    id: 6,
    title: "Keyboard",
    price: 90,
    category: "Periferiya",
    description: "Mexanik va yoritgichli qulay klaviatura",
  },
];

app.use(cors());
app.use(express.json());

app.post("/login", (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ message: "Email va parolni kiriting" });
  }

  const user = USERS.find(
    (u) => u.email === email && u.password === password
  );

  if (user) {
    return res.status(200).json({ token: VALID_TOKEN });
  }

  return res.status(401).json({ message: "Email yoki parol xato" });
});

app.post("/register", (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Ism, email va parolni kiriting" });
  }

  const exists = USERS.some((u) => u.email === email);
  if (exists) {
    return res
      .status(409)
      .json({ message: "Bu email allaqachon ro'yxatdan o'tgan" });
  }

  USERS.push({ name, email, password });
  return res.status(201).json({ token: VALID_TOKEN });
});

app.get("/products", (req, res) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : authHeader.trim();

  if (!token || token !== VALID_TOKEN) {
    return res.status(403).json({ message: "Token yo'q yoki noto'g'ri" });
  }

  return res.status(200).json(PRODUCTS);
});

app.listen(PORT, () => {
  console.log(`Backend server http://localhost:${PORT} da ishga tushdi`);
});
