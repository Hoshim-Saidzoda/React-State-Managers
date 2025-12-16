import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import useTodoStore from "../../store/zustand/zustandasync";
import { Card, Typography, Button, Image } from "antd";
import { useTheme } from "../../pages/Context/darc-mode";

const { Title, Paragraph } = Typography;

const AboutById = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const { id } = useParams();
  const { currentTodo, getTodoById } = useTodoStore();

  useEffect(() => {
    if (id) getTodoById(id);
  }, [id, getTodoById]);

  if (!currentTodo) return <p style={{ color: isDark ? "#fff" : "#000" }}>Loading...</p>;

  const bg = isDark ? "#1e1e1e" : "#fff";
  const textColor = isDark ? "#fff" : "#000";
  const borderColor = isDark ? "#333" : "#f0f0f0";

  return (
    <Card
      style={{
        maxWidth: 500,
        margin: "20px auto",
        borderRadius: 16,
        boxShadow: isDark ? "0 10px 30px rgba(0,0,0,0.7)" : "0 10px 30px rgba(0,0,0,0.12)",
        textAlign: "center",
        padding: 20,
        background: bg,
        color: textColor,
        border: `1px solid ${borderColor}`,
      }}
      hoverable
    >
      <Title level={3} style={{ marginBottom: 16, color: textColor }}>
        {currentTodo.title}
      </Title>

      {currentTodo.image && (
        <Image
          src={currentTodo.image}
          alt={currentTodo.title}
          width={300}
          height={200}
          style={{ objectFit: "cover", borderRadius: 12, marginBottom: 16 }}
          preview={false}
        />
      )}

      {currentTodo.description && (
        <Paragraph style={{ marginBottom: 16, color: textColor }}>
          {currentTodo.description}
        </Paragraph>
      )}

      <Button
        type="primary"
        style={{
          background: currentTodo.status ? "#52c41a" : "#f5222d",
          border: "none",
          fontWeight: "bold",
          width: "50%",
          color: "#fff",
        }}
        onClick={() => toggleComplete(currentTodo)}
      >
        {currentTodo.status ? "Active" : "Inactive"}
      </Button>
    </Card>
  );
};

export default AboutById;
