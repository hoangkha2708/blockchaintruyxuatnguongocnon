import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AddProduct from "./pages/AddProduct";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import TraceHistory from "./pages/TraceHistory";
import ScanQR from "./pages/ScanQR";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang chủ */}
        <Route path="/" element={<Home />} />

        {/* Trang thêm sản phẩm */}
        <Route path="/add" element={<AddProduct />} />

        {/* Danh sách sản phẩm */}
        <Route path="/products" element={<ProductList />} />

        {/* 👇 ĐÃ SỬA: /product/:id (bỏ chữ 's' để khớp với navigate bên AddProduct) */}
        <Route path="/product/:id" element={<ProductDetail />} />

        {/* Lịch sử truy xuất */}
        <Route path="/trace/:id" element={<TraceHistory />} />

        {/* Trang quét QR */}
        <Route path="/scan" element={<ScanQR />} />

        {/* Trang 404 */}
        <Route path="*" element={<h2>❌ 404 Not Found - Trang không tồn tại</h2>} />
      </Routes>
    </BrowserRouter>
  );
}