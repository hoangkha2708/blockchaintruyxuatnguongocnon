import { useNavigate } from "react-router-dom";

export default function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      style={{
        marginBottom: 16,
        background: "#e5e7eb",
        border: "none",
        padding: "8px 14px",
        borderRadius: 6,
        cursor: "pointer",
      }}
    >
      ⬅ Quay lại
    </button>
  );
}
