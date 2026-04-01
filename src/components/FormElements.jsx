import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function CustomInput({ label, type, value, onChange, isPassword }) {
  const [show, setShow] = useState(false);

  return (
    <div style={{ marginBottom: "15px", textAlign: "left" }}>
      <label
        style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}
      >
        {label}
      </label>
      <div style={{ display: "flex", gap: "5px" }}>
        <input
          type={isPassword ? (show ? "text" : "password") : type}
          value={value}
          onChange={onChange}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            style={{
              padding: "5px",
              cursor: "pointer",
              border: "1px solid #ccc",
              borderRadius: "5px",
              background: "white",
            }}
          >
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
    </div>
  );
}

export function ActionButton({ text, onClick, color, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        padding: "10px 20px",
        backgroundColor: color,
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold",
        width: "100%",
      }}
    >
      {text}
    </button>
  );
}
