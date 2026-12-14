import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("test@gmail.com");
  const [password, setPassword] = useState("123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    if (nextMode === "login") {
      setEmail("test@gmail.com");
      setPassword("123");
    } else {
      setName("");
      setEmail("");
      setPassword("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const isRegister = mode === "register";
    const endpoint = isRegister
      ? "http://localhost:5000/register"
      : "http://localhost:5000/login";
    const payload = isRegister
      ? { name, email, password }
      : { email, password };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Xatolik yuz berdi");
        return;
      }

      localStorage.setItem("token", data.token);
      navigate("/products");
    } catch {
      setError("Serverga ulanib bo'lmadi. Backend ishlayaptimi?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">LP</div>
          <h1>Login + Products</h1>
          <p>
            {mode === "login"
              ? "Hisobingizga kiring va mahsulotlarni ko'ring"
              : "Yangi hisob yarating va tizimga kiring"}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${mode === "login" ? "active" : ""}`}
            onClick={() => switchMode("login")}
          >
            Kirish
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === "register" ? "active" : ""}`}
            onClick={() => switchMode("register")}
          >
            Ro'yxatdan o'tish
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="form-group">
              <label htmlFor="name">Ism</label>
              <input
                id="name"
                type="text"
                className="form-input"
                placeholder="Ismingizni kiriting"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Parol</label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="Parolingiz"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <div className="error-box">{error}</div>}

          <button type="submit" disabled={loading} className="primary-btn">
            {loading
              ? "Kutilmoqda..."
              : mode === "login"
              ? "Kirish"
              : "Ro'yxatdan o'tish"}
          </button>
        </form>

        {mode === "login" && (
          <div className="demo-hint">
            Test kirish: <code>test@gmail.com</code> / <code>123</code>
          </div>
        )}
      </div>
    </div>
  );
}
