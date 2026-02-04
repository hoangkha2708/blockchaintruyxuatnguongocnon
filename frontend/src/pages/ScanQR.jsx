import { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import SHA256 from "crypto-js/sha256";
import { useNavigate } from "react-router-dom";

function ScanQR() {
  const [qrResult, setQrResult] = useState("");
  const [block, setBlock] = useState(null);

  const navigate = useNavigate();
  const scannerRef = useRef(null); // ⭐ giữ instance

  useEffect(() => {
    if (scannerRef.current) return;

    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: 250 },
      false
    );

    scannerRef.current = scanner;

    scanner.render(
      (decodedText) => {
        setQrResult(decodedText);

        const hash = SHA256(decodedText + Date.now()).toString();
        const time = new Date().toLocaleString();
        setBlock({ hash, time });

        scanner.clear().catch(() => {});

        try {
          const url = new URL(decodedText);
          const id = url.searchParams.get("id");

          if (id) {
            setTimeout(() => {
              navigate(`/products/${id}`);
            }, 1500);
          }
        } catch {
          console.log("QR không phải URL");
        }
      },
      (error) => {
        if (error?.name !== "NotFoundException") {
          console.error(error);
        }
      }
    );

    return () => {
      scannerRef.current?.clear().catch(() => {});
      scannerRef.current = null;
    };
  }, [navigate]);

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* ✅ NÚT TRỞ LẠI */}
        <button style={styles.backBtn} onClick={() => navigate("/")}>
          ⬅ Trở lại trang chủ
        </button>

        <h3 style={styles.title}>📷 Quét QR & Xác thực Blockchain</h3>

        {!qrResult && (
          <>
            <p style={styles.desc}>Đưa mã QR vào khung camera</p>
            <div id="qr-reader" style={styles.qr}></div>
          </>
        )}

        {qrResult && (
          <>
            <div style={styles.success}>✅ Quét thành công</div>

            <div style={styles.box}>
              <b>Mã QR:</b>
              <p style={styles.text}>{qrResult}</p>
            </div>

            <div style={styles.box}>
              <b>🔐 Blockchain (Mock)</b>
              <p style={styles.hash}>{block?.hash}</p>
              <small>{block?.time}</small>
            </div>

            <p style={styles.note}>
              ⏳ Đang chuyển sang trang truy xuất sản phẩm...
            </p>

            <button
              style={styles.button}
              onClick={() => window.location.reload()}
            >
              🔄 Quét lại
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ScanQR;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#fff",
    width: 420,
    padding: 24,
    borderRadius: 12,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  backBtn: {
    border: "none",
    background: "transparent",
    color: "#2563eb",
    cursor: "pointer",
    marginBottom: 10,
    textAlign: "left",
    width: "100%",
  },
  title: {
    marginBottom: 16,
    color: "#1f2937",
  },
  desc: {
    color: "#555",
    marginBottom: 10,
  },
  qr: {
    width: "100%",
  },
  success: {
    background: "#e6fffa",
    color: "#065f46",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    fontWeight: "bold",
  },
  box: {
    background: "#f9fafb",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    textAlign: "left",
  },
  text: {
    wordBreak: "break-all",
    margin: 0,
  },
  hash: {
    wordBreak: "break-all",
    fontSize: 12,
    color: "#555",
  },
  note: {
    fontSize: 13,
    color: "#2563eb",
  },
  button: {
    marginTop: 10,
    padding: "10px 16px",
    border: "none",
    borderRadius: 8,
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },
};
