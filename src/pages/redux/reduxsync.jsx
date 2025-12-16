import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../pages/Context/darc-mode";
import {
  addUser,
  deleteUser,
  startEdit,
  saveEdit,
  toggleStatus,
  setSearch,
  setFilterStatus,
  setInpTitle,
} from "../../store/redux/reduxsync";

import { Input, Select, Button, Card, Row, Col, Space, Modal } from "antd";

const { Option } = Select;

const Syncpage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const { data, inpTitle, editId, search, filterStatus } = useSelector(
    (store) => store.sync
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = data.filter((todo) => {
    if (search && !todo.title.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (filterStatus === "Active" && !todo.status) return false;
    if (filterStatus === "InActive" && todo.status) return false;
    return true;
  });

  const openModal = (todo = null) => {
    if (todo) dispatch(startEdit(todo));
    else dispatch(setInpTitle(""));
    setIsModalOpen(true);
  };

  const handleOk = () => {
    if (editId) dispatch(saveEdit());
    else dispatch(addUser());
    setIsModalOpen(false);
  };

  const bg = isDark ? "#1e1e1e" : "#ffffffff";
  const cardBg = isDark ? "#2b2b2b" : "#fff";
  const textColor = isDark ? "#fff" : "#000";
  const secondaryText = isDark ? "#aaa" : "#595959";

  return (
    <div style={{ padding: 20, minHeight: "100vh", background: bg }}>
      <Space direction="vertical" size="middle" style={{ width: "100%", marginBottom: 20 }}>
        <Space wrap>
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            style={{ width: 200, background: isDark ? "#333" : "#fff", color: textColor }}
          />
          <Select
            value={filterStatus}
            onChange={(value) => dispatch(setFilterStatus(value))}
            style={{ width: 150, background: isDark ? "#333" : "#fff", color: textColor }}
          >
            <Option value="all">All</Option>
            <Option value="Active">Active</Option>
            <Option value="InActive">InActive</Option>
          </Select>
          <Button type="primary" onClick={() => openModal()}>
            {editId ? "Save" : "Add"}
          </Button>
        </Space>
      </Space>

      <Row gutter={[16, 16]}>
        {filtered.map((elem) => (
          <Col key={elem.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              style={{
                borderRadius: 12,
                boxShadow: isDark ? "0 6px 16px rgba(0,0,0,0.7)" : "0 6px 16px rgba(0,0,0,0.15)",
                transition: "transform 0.3s",
                overflow: "hidden",
                borderTop: `4px solid ${elem.status ? "#52c41a" : "#f5222d"}`,
                background: cardBg,
                color: textColor,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              actions={[
                <Button type="link" onClick={() => openModal(elem)} style={{ color: textColor }}>
                  Edit
                </Button>,
                <Button type="link" danger onClick={() => dispatch(deleteUser(elem.id))}>
                  Delete
                </Button>,
                <Button
                  type="link"
                  onClick={() => navigate(`/sync/${elem.id}`)}
                  style={{ color: textColor }}
                >
                  Info
                </Button>,
              ]}
            >
              <div
                style={{
                  minHeight: 100,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isDark ? "#333" : "#f0f2f5",
                  marginBottom: 10,
                  fontSize: 24,
                  fontWeight: "bold",
                  color: "#1890ff",
                  borderRadius: 8,
                }}
              >
                {elem.title[0].toUpperCase()}
              </div>
              <h4 style={{ color: textColor }}>{elem.title}</h4>
              <div
                onClick={() => dispatch(toggleStatus(elem.id))}
                style={{
                  display: "inline-block",
                  padding: "2px 12px",
                  borderRadius: 12,
                  backgroundColor: elem.status ? "#52c41a" : "#f5222d",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "bold",
                  marginTop: 10,
                }}
              >
                {elem.status ? "Active" : "Inactive"}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={editId ? "Edit User" : "Add User"}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
        okText={editId ? "Save" : "Add"}
        bodyStyle={{ background: cardBg, color: textColor }}
      >
        <Input
          placeholder="Enter name"
          value={inpTitle}
          onChange={(e) => dispatch(setInpTitle(e.target.value))}
          style={{ background: isDark ? "#333" : "#fff", color: textColor }}
        />
      </Modal>
    </div>
  );
};

export default Syncpage;
