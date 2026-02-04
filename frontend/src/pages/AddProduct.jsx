import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createHash } from "../utils/hash";
import { addTrace } from "../blockchain/traceability";

export default function AddProduct() {
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [batch, setBatch] = useState("");
  const [producer, setProducer] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setCode("");
    setName("");
    setBatch("");
    setProducer("");
    setDesc("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    try {
      if (!code.trim() || !name.trim()) {
        alert("⚠️ Nhập mã + tên sản phẩm");
        return;
      }

      setLoading(true);

      const productData = {
        productId: code.trim(),
        name: name.trim(),
        batch: batch.trim(),
        producer: producer.trim(),
        description: desc.trim(),
        createdAt: new Date().toISOString(),
      };

      // ======================
      // OFF-CHAIN
      // ======================
      const products = JSON.parse(localStorage.getItem("products")) || [];

      if (products.some((p) => p.productId === productData.productId)) {
        alert("❌ Mã đã tồn tại");
        return;
      }

      products.push(productData);
      localStorage.setItem("products", JSON.stringify(products));

      // ======================
      // HASH
      // ======================
      const hash = await createHash(productData);

      // ======================
      // BLOCKCHAIN
      // ======================
      const txHash = await addTrace(
      productData.productId,
      hash,
      productData.producer,
      productData.description
      );


      alert("✅ Thành công!\nTx: " + txHash);

      resetForm();

      // 👉 tự động qua trang chi tiết
      navigate(`/product/${productData.productId}`);
    } catch (err) {
      console.error(err);
      alert("❌ Lỗi blockchain");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <Link to="/" style={styles.back}>⬅ Trang chủ</Link>

      <div style={styles.card}>
        <h2>🌾 Thêm sản phẩm</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input placeholder="Mã Sản Phẩm" value={code} onChange={e => setCode(e.target.value)} />
          <input placeholder="Tên Sản Phẩm" value={name} onChange={e => setName(e.target.value)} />
          <input placeholder="Số Lô" value={batch} onChange={e => setBatch(e.target.value)} />
          <input placeholder="Nhà Sản Xuất" value={producer} onChange={e => setProducer(e.target.value)} />
          <textarea placeholder="Mô tả" value={desc} onChange={e => setDesc(e.target.value)} />

          <button disabled={loading}>
            {loading ? "⏳ Đang ghi..." : "💾 Lưu"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: 40, textAlign: "center" },
  card: { maxWidth: 400, margin: "auto", display: "flex", flexDirection: "column", gap: 10 },
  form: { display: "flex", flexDirection: "column", gap: 10 },
  back: { position: "absolute", left: 20, top: 20 }
};
