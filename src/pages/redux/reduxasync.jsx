import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../pages/Context/darc-mode";

import {
  fetchTodos,
  addTodo,
  editTodo,
  deleteTodo,
  toggleComplete,
  setSearch,
  setFilterStatus,
} from "../../store/redux/reduxasync";

import {
  Input,
  Select,
  Button,
  Card,
  Row,
  Col,
  Switch,
  Space,
  Typography,
  Modal,
} from "antd";

const { Search } = Input;
const { Option } = Select;
const { Title } = Typography;

const ReduxAsync = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const { data, search, filterStatus } = useSelector((s) => s.async);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", image: "" });
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openModal = (todo = null) => {
    if (todo) {
      setForm({ name: todo.name, image: todo.image || "" });
      setEditingId(todo.id);
    } else {
      setForm({ name: "", image: "" });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleOk = () => {
 
    if (editingId) {
      const todo = data.find((t) => t.id == editingId);
      dispatch(editTodo({ ...todo, name: form.name, image: form.image }));
    } else {
      dispatch(addTodo({ name: form.name, image: form.image }));
    }

    setForm({ name: "", image: "" });
    setEditingId(null);
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setForm({ name: "", image: "" });
    setEditingId(null);
    setIsModalOpen(false);
  };

  const filtered = data.filter((todo) => {
    const matchesSearch = !search || todo.name.toLowerCase().includes(search.toLowerCase());
    let matchesStatus = true;
    if (filterStatus === "Active") matchesStatus = todo.status;
    else if (filterStatus === "InActive") matchesStatus = !todo.status;
    return matchesSearch && matchesStatus;
  });

  const bg = isDark ? "#1e1e1e" : "#ffffffff";
  const cardBg = isDark ? "#2b2b2b" : "#fff";
  const textColor = isDark ? "#fff" : "#000";
  const borderColor = isDark ? "#333" : "#f0f0f0";
  const inputBg = isDark ? "#333" : "#fff";

  return (
    <div style={{ padding: 20, background: bg, minHeight: "100vh" }}>
      <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12} md={8}>
          <Search
            placeholder="Search todos..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            allowClear
            style={{ background: inputBg, color: textColor, borderColor }}
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Select
            value={filterStatus}
            onChange={(value) => dispatch(setFilterStatus(value))}
            style={{ width: "100%", background: inputBg, color: textColor, borderColor }}
          >
            <Option value="all">All</Option>
            <Option value="Active">Active</Option>
            <Option value="InActive">Inactive</Option>
          </Select>
        </Col>
        <Col xs={24} sm={24} md={10} style={{ textAlign: "right" }}>
          <Button type="primary" onClick={() => openModal()}>
            Add Todo
          </Button>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {filtered.map((todo) => (
          <Col key={todo.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              cover={
                todo.image && (
                  <img
                    alt={todo.name}
                    src={todo.image}
                    style={{
                      objectFit: "cover",
                      height: 200,
                      borderTopLeftRadius: 12,
                      borderTopRightRadius: 12,
                    }}
                  />
                )
              }
              style={{
                borderRadius: 12,
                boxShadow: isDark
                  ? "0 6px 16px rgba(0,0,0,0.7)"
                  : "0 6px 16px rgba(0,0,0,0.15)",
                background: cardBg,
                color: textColor,
              }}
            >
              <Title level={5} style={{ color: textColor }}>
                {todo.name}
              </Title>
              <Space direction="vertical" style={{ width: "100%" }}>
                <Switch
                  checked={todo.status}
                  onChange={() => dispatch(toggleComplete(todo))}
                  checkedChildren="Active"
                  unCheckedChildren="Inactive"
                />
                <Space wrap>
                  <Button size="small" onClick={() => openModal(todo)}  >
                    Edit
                  </Button>
                  <Button size="small" danger onClick={() => dispatch(deleteTodo(todo.id))}>
                    Delete
                  </Button>
                  <Button size="small" type="link" onClick={() => navigate(`/async/${todo.id}`)} style={{ color: textColor }}>
                    Info
                  </Button>
                </Space>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={editingId ? "Edit Todo" : "Add Todo"}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText={editingId ? "Save" : "Add"}
        bodyStyle={{ background: cardBg, color: textColor }}
      >
        <Space direction="vertical" style={{ width: "100%" }} size="large">
          <Input
            name="name"
            placeholder="Todo Name"
            value={form.name}
            onChange={handleChange}
            style={{ background: inputBg, color: textColor }}
          />
          <Input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
            style={{ background: inputBg, color: textColor }}
          />
        </Space>
      </Modal>
    </div>
  );
};

export default ReduxAsync;
