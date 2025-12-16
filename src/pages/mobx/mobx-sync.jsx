import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { todoStore } from "../../store/mobx/mobx-sycn";
import { useTheme } from "../../pages/Context/darc-mode";

import {
  Input,
  Button,
  Card,
  List,
  Space,
  Typography,
  Checkbox,
  Tag,
  Image,
} from "antd";

const { Title, Text } = Typography;

const TodoList = observer(() => {
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

 const handleSubmit = () => {
   if (editId) {
    todoStore.editTodo(editId, text);  
    setEditId(null);
  } else {
    todoStore.addTodo(text);
  }
  setText("");
};

  const startEdit = (todo) => {
    setEditId(todo.id);
    setText(todo.title);
  };

  const cancelEdit = () => {
    setEditId(null);
    setText("");
  };

  const toggleStatus =(id) => {
  this.todos = this.todos.map(todo =>
    todo.id === id ? { ...todo, status: !todo.status } : todo
  );
}


  const deleteTodo = (id) => {
    todoStore.deleteTodo(id);
  };

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: 32,
        background: isDark ? "#1e1e1e" : "#f5f5f5",
        color: isDark ? "#fff" : "#000",
        minHeight: "100vh",
      }}
    >
      <Title level={3} style={{ color: isDark ? "#fff" : "#000", marginBottom: 24 }}>
       </Title>

      <Card
        style={{
          marginBottom: 24,
          padding: 16,
          background: isDark ? "#2b2b2b" : "#fff",
          borderRadius: 14,
          boxShadow: isDark
            ? "0 4px 12px rgba(0,0,0,0.5)"
            : "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <Space style={{ width: "100%" }} size="middle">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={editId ? "Edit todo" : "Add new todo"}
            style={{
              flex: 1,
              background: isDark ? "#1e1e1e" : "#fff",
              color: isDark ? "#fff" : "#000",
              borderColor: isDark ? "#444" : "#d9d9d9",
              borderRadius: 8,
            }}
          />
          <Button type="primary" onClick={handleSubmit} style={{ borderRadius: 8 }}>
            {editId ? "Save" : "Add"}
          </Button>
          {editId && (
            <Button onClick={cancelEdit} danger style={{ borderRadius: 8 }}>
              Cancel
            </Button>
          )}
        </Space>
      </Card>

      <Card
        style={{
          padding: 16,
          background: isDark ? "#2b2b2b" : "#fff",
          borderRadius: 14,
          boxShadow: isDark
            ? "0 4px 12px rgba(0,0,0,0.5)"
            : "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <List
          dataSource={todoStore.todos}
          locale={{ emptyText: "No todos yet" }}
          renderItem={(todo) => (
            <List.Item
              actions={[
                <Button size="small" onClick={() => startEdit(todo)}>
                  Edit
                </Button>,
                <Button size="small" danger onClick={() => deleteTodo(todo.id)}>
                  Delete
                </Button>,
              ]}
              style={{
                background: isDark ? "#333" : "#fafafa",
                borderRadius: 10,
                marginBottom: 8,
                padding: 12,
              }}
            >
              <List.Item.Meta
                title={
                  <Space>
            <Checkbox
  checked={todo.status}
  onChange={() => todoStore.toggleStatus(todo.id)}  
  style={{ color: isDark ? "#fff" : "#000" }}
/>
           <Text delete={todo.status} style={{ color: isDark ? "#fff" : "#000" }}>
                      {todo.title}
                    </Text>
                    <Tag color={todo.status ? "green" : "red"}>
                      {todo.status ? "Active" : "Inactive"}
                    </Tag>
                  </Space>
                }
                description={
                     <Image
                      src={todo.Image}
                      width={80}
                      height={80}
                      style={{ objectFit: "cover", borderRadius: 8 }}
                    />
                    
                }
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
});

export default TodoList;
