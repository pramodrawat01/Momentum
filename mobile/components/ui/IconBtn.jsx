import { useState } from "react";
import { TouchableOpacity } from "react-native";

/** Icon button with optional label */
function IconBtn({ icon, label, active = false, onClick }) {
  const [pressed, setPressed] = useState(false);
  return (
    <TouchableOpacity
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{
        background: "none", border: "none", cursor: "pointer", display: "flex",
        alignItems: "center", gap: 4, padding: "4px 6px", borderRadius: 8,
        transform: pressed ? "scale(0.88)" : "scale(1)", transition: "transform 0.15s ease",
        color: active ? theme.colors.primary : theme.colors.grey1,
        fontFamily: theme.font.body, fontSize: 13, fontWeight: 600,
      }}
    >
      {icon}
      {label && <span style={{ fontSize: 12, color: active ? theme.colors.primary : theme.colors.grey1 }}>{label}</span>}
    </TouchableOpacity>
  );
}

export default IconBtn