import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTrace } from "../blockchain/traceability";

export default function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [traces, setTraces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [id]);

  const load = async () => {
    setLoading(true);

    const products = JSON.parse(localStorage.getItem("products")) || [];
    const found = products.find((p) => p.productId === id);

    setProduct(found);

    if (found) {
      const data = await getTrace(id);
      setTraces(data || []);
    }

    setLoading(false);
  };

  if (loading) return <div style={{ padding: 30 }}>⏳ Đang tải...</div>;
  if (!product) return <div style={{ padding: 30 }}>❌ Không tìm thấy sản phẩm</div>;

  return (
    <div style={{ padding: 30, maxWidth: 900, margin: "auto" }}>
      <Link to="/">⬅ Trang chủ</Link>

      <h2>📦 Thông tin sản phẩm</h2>

      <p><b>Mã:</b> {product.productId}</p>
      <p><b>Tên:</b> {product.name}</p>
      <p><b>Batch:</b> {product.batch}</p>
      <p><b>Producer:</b> {product.producer}</p>

      <hr />

      <h3>🔗 Lịch sử truy xuất (Blockchain Timeline)</h3>

      {traces.length === 0 && <p>Chưa có trace</p>}

      {traces.map((t, i) => {
        const time = Number(t.time); // 🔥 KHÔNG *1000

        return (
          <div
            key={i}
            style={{
              borderLeft: "4px solid #22c55e",
              paddingLeft: 12,
              marginBottom: 14,
              background: "#f8fafc",
              padding: 10,
              borderRadius: 6,
            }}
          >
            <p><b>Step #{i + 1}</b></p>

            <p>🔑 Hash: {t.hashData}</p>

            <p>👤 Actor: {t.actor}</p>

            <p>
              ⏰ {time ? new Date(time).toLocaleString() : "N/A"}
            </p>

            {t.txHash && (
              <a
                href={`https://testnet.cronoscan.com/tx/${t.txHash}`}
                target="_blank"
                rel="noreferrer"
              >
                🔍 Xem CronosScan
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
