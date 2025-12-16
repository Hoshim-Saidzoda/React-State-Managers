import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useTodoStore from "../../store/zustand/zustandasync";
import { Card, Row, Col, Button, Modal, Input, Space } from "antd";
import { useTheme } from "../../pages/Context/darc-mode";

const Async = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const { data, getTodos, addTodo, editTodo, deleteTodo, toggleComplete } = useTodoStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState("add");
  const [currentTodo, setCurrentTodo] = useState(null);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    getTodos();
  }, [getTodos]);

  const openModal = (todo = null) => {
    if (todo) {
      setMode("edit");
      setCurrentTodo(todo);
      setName(todo.name);
      setDesc(todo.description || "");
      setImage(todo.image || "");
    } else {
      setMode("add");
      setCurrentTodo(null);
      setName("");
      setDesc("");
      setImage("");
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (mode === "add") await addTodo({ name, description: desc, image });
    else if (mode === "edit" && currentTodo) await editTodo({ ...currentTodo, name, description: desc, image });
    setIsModalOpen(false);
  };

  const filteredTodos = data.filter(todo => {
    if (filter === "active") return todo.status;
    if (filter === "inactive") return !todo.status;
    return true;
  });

  const bg = isDark ? "#1e1e1e" : "#ffffffff";
  const cardBg = isDark ? "#2b2b2b" : "#fff";
  const textColor = isDark ? "#fff" : "#000";
  const secondaryText = isDark ? "#aaa" : "#595959";

  return (
    <div style={{ padding: 20, background: bg, minHeight: "100vh" }}>
      <Space style={{ marginBottom: 20 }}>
        {["all", "active", "inactive"].map(f => (
          <Button
            key={f}
            type={filter === f ? "primary" : "default"}
            style={{
              textTransform: "capitalize",
              fontWeight: "bold",
              background: isDark && filter === f ? "#555" : filter === f ? "#1890ff" : "",
              color: isDark && filter === f ? "#fff" : filter === f ? "#fff" : "",
              borderRadius: 20,
              minWidth: 80
            }}
            onClick={() => setFilter(f)}
          >
            {f}
          </Button>
        ))}
        <Button type="primary" onClick={() => openModal()}>Add Todo</Button>
      </Space>

      <Row gutter={[16, 16]}>
        {filteredTodos.map(todo => (
          <Col key={todo.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              style={{
                borderRadius: 20,
                boxShadow: isDark ? "0 10px 25px rgba(0,0,0,0.7)" : "0 10px 25px rgba(0,0,0,0.12)",
                overflow: "hidden",
                transition: "transform 0.3s, box-shadow 0.3s",
                background: cardBg,
                color: textColor
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = isDark ? "0 15px 35px rgba(0,0,0,0.9)" : "0 15px 35px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = isDark ? "0 10px 25px rgba(0,0,0,0.7)" : "0 10px 25px rgba(0,0,0,0.12)";
              }}
              actions={[
                <Button type="link" style={{ color: textColor }} onClick={() => openModal(todo)}>Edit</Button>,
                <Button type="link" danger onClick={() => deleteTodo(todo.id)}>Delete</Button>,
                <Button type="link" style={{ color: textColor }} onClick={() => navigate(`/async/${todo.id}`)}>Info</Button>,
              ]}
            >
                 <img
                  src={todo.image}
                  alt={todo.name}
                  style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 12, marginBottom: 10 }}
                />
                

              <h3 style={{ marginBottom: 8, color: textColor }}>{todo.name}</h3>
              {todo.description && <p style={{ color: secondaryText }}>{todo.description}</p>}

              <Button
                type="primary"
                style={{
                  width: "100%",
                  background: todo.status ? "linear-gradient(90deg,#52c41a,#73d13d)" : "linear-gradient(90deg,#f5222d,#ff4d4f)",
                  border: "none",
                  fontWeight: "bold",
                  marginTop: 10
                }}
                onClick={() => toggleComplete(todo)}
              >
                {todo.status ? "Active" : "Inactive"}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={mode == "edit" ? "Edit Todo" : "Add Todo"}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText={mode === "edit" ? "Save" : "Add"}
        bodyStyle={{ background: cardBg, color: textColor }}
      >
        <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={{ marginBottom: 10, background: isDark ? "#333" : "#fff", color: textColor }} />
        <Input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} style={{ marginBottom: 10, background: isDark ? "#333" : "#fff", color: textColor }} />
        <Input placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} style={{ background: isDark ? "#333" : "#fff", color: textColor }} />
      </Modal>
    </div>
  );
};

export default Async;
