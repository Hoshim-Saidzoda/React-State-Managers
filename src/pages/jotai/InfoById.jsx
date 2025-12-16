import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import useTodoStore from "../../store/jotai/async";
import { useTheme } from "../../pages/Context/darc-mode";

const AboutById = () => {
  const { id } = useParams();
  const { currentTodo, getTodoById } = useTodoStore();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    if (id) {
      getTodoById(id);
    }
  }, [id, getTodoById]);

  if (!currentTodo) return <p style={{ color: isDark ? "#fff" : "#000" }}>Loading...</p>;

  const bg = isDark ? "#1e1e1e" : "#f5f5f5";
  const textColor = isDark ? "#fff" : "#000";
  const cardBg = isDark ? "#2b2b2b" : "#fff";
  const borderColor = isDark ? "#555" : "#d9d9d9";

  return (
    <div style={{ padding: 20, background: bg, minHeight: "100vh" }}>
      <div style={{ background: cardBg, color: textColor, padding: 16, borderRadius: 8, border: `1px solid ${borderColor}`, maxWidth: 500, margin: "0 auto" }}>
        <h2 style={{ color: textColor }}>{currentTodo?.title || "Untitled"}</h2>
        {currentTodo?.description && <p style={{ color: textColor }}>{currentTodo.description}</p>}
        {currentTodo?.image && (
          <img 
            style={{ width: "250px", borderRadius: 8, marginBottom: 8 }} 
            src={currentTodo.image} 
            alt={currentTodo.title || ""} 
          />
        )}
        <p style={{ color: textColor }}>Status: {currentTodo?.status ? "Active" : "Inactive"}</p>
      </div>
    </div>
  );
};

export default AboutById;
