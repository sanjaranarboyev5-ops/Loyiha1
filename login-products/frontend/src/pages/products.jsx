import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const goToLogin = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/products", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Mahsulotlarni yuklashda xatolik yuz berdi");
          return;
        }

        setProducts(data);
      } catch {
        setError("Serverga ulanib bo'lmadi. Backend ishlayaptimi?");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [navigate]);

  if (loading) {
    return (
      <div className="state-card">
        <p>Yuklanmoqda...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-card">
        <div className="error-box">{error}</div>
        <button onClick={goToLogin} className="primary-btn">
          Login sahifasiga o'tish
        </button>
      </div>
    );
  }

  return (
    <div className="products-page">
      <header className="products-header">
        <div className="products-title-wrap">
          <h2>Mahsulotlar</h2>
          <span className="count-badge">{products.length} ta mahsulot</span>
        </div>
        <button onClick={goToLogin} className="logout-btn">
          Chiqish
        </button>
      </header>

      <ul className="products-grid">
        {products.map(({ id, title, price, category, description }) => (
          <li key={id} className="product-card">
            <div className="product-top">
              <span className="product-category">{category || "Mahsulot"}</span>
              <span className="product-price">${price}</span>
            </div>
            <div>
              <h3 className="product-title">
                {title} - ${price}
              </h3>
              {description && <p className="product-desc">{description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
