import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useNavigate, Link } from "react-router-dom";
import "./ProductList.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // ===============================
  // LOAD + FIX DUPLICATE
  // ===============================
  const fetchProducts = () => {
    const raw = JSON.parse(localStorage.getItem("products")) || [];

    // 🔥 loại bỏ productId trùng
    const unique = Array.from(
      new Map(raw.map((p) => [p.productId, p])).values()
    );

    setProducts(unique);
  };

  // ===============================
  // DELETE
  // ===============================
  const deleteProduct = (id) => {
    if (!window.confirm("Bạn chắc muốn xoá sản phẩm này?")) return;

    const updated = products.filter((p) => p.productId !== id);

    localStorage.setItem("products", JSON.stringify(updated));
    setProducts(updated);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ===============================
  // UI
  // ===============================
  return (
    <div className="product-container">
      <Link to="/" style={{ marginBottom: 16, display: "inline-block" }}>
        ⬅ Trở lại trang chủ
      </Link>

      <div className="header">
        <h2>📦 Danh sách sản phẩm</h2>

        <button className="reload-btn" onClick={fetchProducts}>
          🔄 Tải lại
        </button>
      </div>

      <table className="product-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Mã SP</th>
            <th>Tên</th>
            <th>Mã lô</th>
            <th>Nhà sản xuất</th>
            <th>Ngày tạo</th>
            <th>QR</th>
            <th>Xem</th>
            <th>Xóa</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan="9" style={{ textAlign: "center" }}>
                Chưa có sản phẩm
              </td>
            </tr>
          )}

          {products.map((p, i) => (
            // 🔥 KEY UNIQUE 100%
            <tr key={`${p.productId}_${i}`}>
              <td>{i + 1}</td>
              <td>{p.productId}</td>
              <td>{p.name}</td>
              <td>{p.batch}</td>
              <td>{p.producer}</td>
              <td>{new Date(p.createdAt).toLocaleDateString()}</td>

              <td>
                <QRCodeCanvas
                  // 🔥 FIX route
                  value={`${window.location.origin}/product/${p.productId}`}
                  size={60}
                />
              </td>

              <td>
                <button
                  className="view-btn"
                  // 🔥 FIX route
                  onClick={() => navigate(`/product/${p.productId}`)}
                >
                  Xem
                </button>
              </td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteProduct(p.productId)}
                >
                  ❌ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
