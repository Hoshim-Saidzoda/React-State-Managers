import React, { useState } from "react";
import { useTodos } from "../../store/Context/Context";
import {Input,Button,Card,List,Space,Typography,Checkbox,Tag,Image,Popconfirm,} from "antd";
import { useTheme } from "../../pages/Context/darc-mode";  

const { Title, Text } = Typography;

const TodoList = () => {
  const { todos, addTodo, deleteTodo, editTodo, toggleStatus } = useTodos();
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const { theme } = useTheme(); 

  const handleSubmit = () => {
 
    if (editId) {
      editTodo(editId, text);

      setEditId(null);


    } else {

      addTodo(text);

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

  const isDark = theme == "dark";

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: 24,
        background: isDark ? "#1e1e1e" : "#fff",
        color: isDark ? "#fff" : "#000",
        minHeight: "100vh",
      }}
    >
      <Title level={3} style={{ color: isDark ? "#fff" : "#000" }}>
        Context Todo
      </Title>

      <Card
        style={{
          marginBottom: 16,
          background: isDark ? "#2a2a2a" : "#fff",
        }}
      >
        <Space style={{ width: "100%" }}>
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={editId ? "Edit todo" : "Add todo"}
            style={{
              background: isDark ? "#1e1e1e" : "#fff",
              color: isDark ? "#fffefeff" : "#ffffffff",
              borderColor: isDark ? "#756f6fff" :  "#a19f9fff",
            }}
          />
          <Button type="primary" onClick={handleSubmit}>
            {editId ? "Save" : "Add"}
            
          </Button>
           {editId && (
            <Button danger onClick={cancelEdit}>
              Cancel
            </Button>
          )}
        </Space>
      </Card>

      <Card style={{ background: isDark ? "#2a2a2a" : "#fff" }}>
        <List
          dataSource={todos}
          locale={{ emptyText: "No todos" }}
          renderItem={(todo) => (
            <List.Item
              actions={[
                <Button size="small" onClick={() => startEdit(todo)}>
                  Edit
                </Button>,
                <Popconfirm
                  title="Delete todo?"
                  onConfirm={() => deleteTodo(todo.id)}
                >
                  <Button size="small" danger>
                    Delete
                  </Button>
                </Popconfirm>,
              ]}
              style={{
                background: isDark ? "#2a2a2a" : "#fff",
                color: isDark ? "#fff" : "#000",
              }}
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Checkbox
                      checked={todo.status}
                      onChange={() => toggleStatus(todo.id)}
                    />
                    <Text
                      delete={todo.status}
                      style={{ color: isDark ? "#fff" : "#000" }}
                    >
                      {todo.title}
                    </Text>
                    {todo.status ? (
                      <Tag color="green">Active</Tag>
                    ) : (
                      <Tag color="red">Inactive</Tag>
                    )}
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
};

export default TodoList;
