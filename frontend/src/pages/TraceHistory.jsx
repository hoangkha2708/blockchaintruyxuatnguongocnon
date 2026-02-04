import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTrace } from "../blockchain/traceability";

export default function TraceHistory() {
  const { id } = useParams();

  const [traces, setTraces] = useState([]);
  const [loading, setLoading] = useState(true);

  // =============================
  // LOAD TRACE FROM BLOCKCHAIN
  // =============================
  useEffect(() => {
    const loadTrace = async () => {
      try {
        setLoading(true);

        const data = await getTrace(id);

        // ⭐ chống crash
        setTraces(data || []);
      } catch (err) {
        console.error(err);
        alert("❌ Lỗi tải lịch sử blockchain");
      } finally {
        setLoading(false);
      }
    };

    loadTrace();
  }, [id]);

  // =============================
  // FORMAT TIME
  // =============================
  const formatTime = (ts) => {
    return new Date(ts * 1000).toLocaleString();
  };

  return (
    <div style={styles.page}>

      {/* ⭐ FIX PATH Ở ĐÂY */}
      <Link to={`/products/${id}`} style={styles.back}>
        ⬅ Quay lại sản phẩm
      </Link>

      <h2>📜 Lịch sử truy xuất: {id}</h2>

      {loading && <p>⏳ Đang tải blockchain...</p>}

      {!loading && traces.length === 0 && (
        <p>⚠️ Chưa có dữ liệu trace</p>
      )}

      <div style={styles.list}>
        {traces.map((t, index) => (
          <div key={index} style={styles.card}>
            <p><b>🕒 Thời gian:</b> {formatTime(t.timestamp)}</p>
            <p><b>👤 Actor:</b> {t.actor}</p>
            <p><b>📍 Vị trí:</b> {t.location}</p>
            <p><b>📝 Ghi chú:</b> {t.note}</p>
            <p style={styles.hash}><b>🔑 Hash:</b> {t.hash}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


// =============================
const styles = {
  page: {
    padding: 40,
    textAlign: "center"
  },

  back: {
    position: "absolute",
    left: 20,
    top: 20
  },

  list: {
    marginTop: 30,
    display: "flex",
    flexDirection: "column",
    gap: 15,
    maxWidth: 700,
    marginInline: "auto"
  },

  card: {
    padding: 20,
    border: "1px solid #ddd",
    borderRadius: 12,
    textAlign: "left",
    background: "#fafafa"
  },

  hash: {
    fontSize: 12,
    wordBreak: "break-all",
    color: "#666"
  }
};
