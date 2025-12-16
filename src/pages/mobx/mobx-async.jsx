import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { todoStore } from "../../store/mobx/mobx-async";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../pages/Context/darc-mode";
import {
  Card,
  Row,
  Col,
  Button,
  Input,
  Modal,
  Tag,
  Space,
  Image,
  Select
} from "antd";

const TodoList = observer(() => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    todoStore.getTodos();
  }, []);

  const openAdd = () => {
    setName("");
    setEditId(null);
    setOpen(true);
  };

  const openEdit = (todo) => {
    setName(todo.name);
    setEditId(todo.id);
    setOpen(true);
  };

  const handleSave = () => {
 
    editId
      ? todoStore.editTodo(editId, { name })
      : todoStore.addTodo({ name });

    setOpen(false);
  };

  return (
    <div
      style={{
        padding: 16,
        background: isDark ? "#1e1e1e" : "#f5f5f5",
        minHeight: "100vh",
        color: isDark ? "#fff" : "#000",
      }}
    >
       <Space wrap style={{ marginBottom: 16 }}>
        <Input
          placeholder="Search"
          value={todoStore.search}
          onChange={(e) => todoStore.setSearch(e.target.value)}
          style={{
            width: 200,
            background: isDark ? "#2b2b2b" : "#fff",
            color: isDark ? "#fff" : "#000",
            borderColor: isDark ? "#444" : "#d9d9d9",
          }}
        />

        <Select
          value={todoStore.select}
          onChange={(value) => todoStore.setSelect(value)}
          style={{
            width: 160,
            background: isDark ? "#2b2b2b" : "#fff",
            color: isDark ? "#fff" : "#000",
          }}
          options={[
            { value: "all", label: "All" },
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ]}
        />

        <Button type="primary" onClick={openAdd}>
          + Add Todo
        </Button>
      </Space>

      <Row gutter={[16, 16]}>
        {todoStore.filteredTodos.map((todo) => (
          <Col key={todo.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              style={{
                background: isDark ? "#2b2b2b" : "#fff",
                color: isDark ? "#fff" : "#000",
              }}
              cover={
                <Image
                  src={todo.image}
                  height={160}
                  preview={false}
                  style={{ objectFit: "cover" }}
                />
              }
            >
              <Space direction="vertical" style={{ width: "100%" }}>
                <Space style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong style={{ color: isDark ? "#fff" : "#000" }}>{todo.name}</strong>
                  <Tag color={todo.status ? "green" : "red"}>
                    {todo.status ? "Active" : "Inactive"}
                  </Tag>
                </Space>

                <Button
                  block
                  onClick={() => todoStore.toggleComplete(todo)}
                  style={{ background: isDark ? "#444" : undefined, color: isDark ? "#fff" : undefined }}
                >
                  status
                </Button>

                <Space style={{ width: "100%", justifyContent: "space-between" }}>
                  <Button type="link" onClick={() => openEdit(todo)} style={{ color: isDark ? "#1890ff" : undefined }}>
                    Edit
                  </Button>
                  <Button type="link" danger>
                    <span onClick={() => todoStore.deleteTodo(todo.id)}>Delete</span>
                  </Button>
                  <Button type="link" onClick={() => navigate(`/async/${todo.id}`)} style={{ color: isDark ? "#1890ff" : undefined }}>
                    Info
                  </Button>
                </Space>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={editId ? "Edit Todo" : "Add Todo"}
        open={open}
        onOk={handleSave}
        onCancel={() => setOpen(false)}
        okText="Save"
        style={{ color: isDark ? "#fff" : "#000" }}
        bodyStyle={{ background: isDark ? "#2b2b2b" : "#fff" }}
      >
        <Input
          placeholder="Todo name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ background: isDark ? "#1e1e1e" : "#fff", color: isDark ? "#fff" : "#000" }}
        />
      </Modal>
    </div>
  );
});

export default TodoList;
