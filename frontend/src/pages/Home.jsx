import { Link } from "react-router-dom";
import { ethers } from "ethers";
import { useState } from "react";

/* ===== UI COMPONENTS ===== */
const Card = ({ title, icon, children }) => (
  <div style={{
    background: "#fff",
    borderRadius: 14,
    padding: 20,
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)"
  }}>
    <h3 style={{ marginBottom: 12, fontSize: 18 }}>
      {icon} {title}
    </h3>
    {children}
  </div>
);

const Button = ({ text, to, bg, color = "#fff", onClick }) =>
  to ? (
    <Link
      to={to}
      style={{
        padding: "14px 26px",
        borderRadius: 10,
        background: bg,
        color,
        textDecoration: "none",
        fontWeight: 600,
        fontSize: 15
      }}
    >
      {text}
    </Link>
  ) : (
    <button
      onClick={onClick}
      style={{
        padding: "14px 26px",
        borderRadius: 10,
        background: bg,
        color,
        fontWeight: 600,
        fontSize: 15,
        border: "none",
        cursor: "pointer"
      }}
    >
      {text}
    </button>
  );

/* ===== HOME ===== */
function Home() {
  const [wallet, setWallet] = useState(null);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Vui lòng cài MetaMask");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    setWallet(address);
  };

  return (
    <div style={{ background: "#f4f6f8", minHeight: "100vh" }}>

      {/* ===== HERO ===== */}
      <section style={{
        background: "linear-gradient(135deg, #198754, #5dd39e)",
        color: "#fff",
        padding: "80px 20px"
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h1 style={{ fontSize: 38, marginBottom: 16 }}>
            🌱 Truy xuất nguồn gốc nông sản bằng Blockchain
          </h1>

          <p style={{ fontSize: 18, maxWidth: 700 }}>
            Minh bạch – Chống giả mạo – Tăng niềm tin người tiêu dùng
          </p>

          <div style={{ marginTop: 30, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Button text="➕ Thêm sản phẩm" to="/add" bg="#ffffff" color="#198754" />
            <Button text="📦 Danh sách sản phẩm" to="/products" bg="#0d6efd" />
            <Button text="🔍 Quét QR" to="/scan" bg="#ffc107" color="#000" />

            <Button
              text={wallet ? "🦊 " + wallet.slice(0, 6) + "..." + wallet.slice(-4) : "🔗 Kết nối MetaMask"}
              bg="#000"
              onClick={connectWallet}
            />
          </div>
        </div>
      </section>

      {/* ===== CONTENT ===== */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "50px 20px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 24,
          marginBottom: 50
        }}>
          <Card title="Blockchain" icon="⛓">
            <p>Dữ liệu bất biến, không thể chỉnh sửa.</p>
          </Card>

          <Card title="QR Code" icon="📱">
            <p>Quét QR để xem lịch sử sản phẩm.</p>
          </Card>

          <Card title="Minh bạch" icon="🔍">
            <p>Truy xuất toàn bộ chuỗi cung ứng.</p>
          </Card>
        </div>
        {/* ===== FARM INFO ===== */} <Card title="Thông tin nông trại" icon="📍"> <p><b>Tên:</b> Nông Trại Hữu Cơ An Phát</p> <p><b>Địa chỉ:</b> Long An, Việt Nam</p> <p><b>Diện tích:</b> 3.5 ha</p> <p><b>Chứng nhận:</b> GlobalGAP</p> </Card>
      </section>
      {/* ===== FOOTER ===== */}

      <footer style={{
        background: "#198754",
        color: "#fff",
        textAlign: "center",
        padding: 16
      }}>
        © 2026 Blockchain Traceability
      </footer>

    </div>
  );
}

export default Home;
