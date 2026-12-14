import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/login.jsx";
import Products from "./pages/products.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}
