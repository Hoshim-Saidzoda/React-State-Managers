import React, { useState } from "react";
 import useSyncStore from "../../store/zustand/zustansync";
import { Input, Button, Card, Row, Col, Space, Typography, Image, Modal } from "antd";
import { useTheme } from "../../pages/Context/darc-mode";

const { Text } = Typography;

const SyncPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const {data,inpTitle,editId,searchQuery,filter,setInpTitle,addUser,deleteUser,startEdit,saveEdit,toStatus,setSearchQuery,setFilter,
  } = useSyncStore();

   const [currentItem, setCurrentItem] = useState(null);  

  const filteredData = data
    .filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(item => {
      if (filter == "active") return item.status;
      if (filter == "completed") return !item.status;
      return true;
    });

  const handleSubmit = () => {
    editId ? saveEdit() : addUser();
  };

  const bg = isDark ? "#1e1e1e" : "#fffefeff";
  const cardBg = isDark ? "#2b2b2b" : "#fff";
  const textColor = isDark ? "#f8f8f8ff" : "#000";
  const borderColor = isDark ? "#c5ababff" : "#f0f0f0";
  const inputBg = isDark ? "#333" : "#fff";

  return (
    <div style={{ padding: 20, background: bg, minHeight: "100vh" }}>
      <Space style={{ marginBottom: 20, flexWrap: "wrap", gap: 8 }}>
        <Input
          placeholder="Task title"
          value={inpTitle}
          onChange={e => setInpTitle(e.target.value)}
          onPressEnter={handleSubmit}
          style={{ width: 200, background: inputBg, color: textColor, borderColor }}
        />
        <Button type="primary" onClick={handleSubmit}>
          {editId ? "Save" : "Add"}
        </Button>

        <Input
          placeholder="Search"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{ width: 200, background: inputBg, color: textColor, borderColor }}
        />

        <Space>
          {["all", "active", "completed"].map(f => (
            <Button
              key={f}
              type={filter === f ? "primary" : "default"}
              style={{
                textTransform: "capitalize",
                fontWeight: "bold",
                borderRadius: 20,
                minWidth: 80,
                background: isDark && filter === f ? "#000000ff" : "#f3f3f3ff",
                color: isDark ? "#6d0d0dff" : "#421b1bff",
              }}
              onClick={() => setFilter(f)}
            >
              {f == "completed" ? "Inactive" : f.charAt(0).toUpperCase() + f.slice(1)}
            </Button>
          ))}
        </Space>
      </Space>

      <Row gutter={[16, 16]}>
        {filteredData.map(item => (
          <Col key={item.id} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              style={{
                borderRadius: 16,
                boxShadow: isDark ? "0 8px 20px rgba(0,0,0,0.7)" : "0 8px 20px rgba(0,0,0,0.1)",
                overflow: "hidden",
                transition: "transform 0.3s, box-shadow 0.3s",
                background: cardBg,
                color: textColor,
                border: `1px solid ${borderColor}`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = isDark
                  ? "0 12px 30px rgba(0,0,0,0.9)"
                  : "0 12px 30px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = isDark
                  ? "0 8px 20px rgba(0,0,0,0.7)"
                  : "0 8px 20px rgba(0,0,0,0.1)";
              }}
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  width="100%"
                  height={140}
                  style={{ objectFit: "cover", borderRadius: 12, marginBottom: 12 }}
                  preview={false}
                />
              )}

              <Text strong style={{ display: "block", marginBottom: 8, fontSize: 16, color: textColor }}>
                {item.title}
              </Text>

              <Button
                type="primary"
                style={{
                  width: "100%",
                  marginBottom: 12,
                  background: item.status ? "#52c41a" : "#f5222d",
                  border: "none",
                  fontWeight: "bold",
                  color: "#fff",
                }}
                onClick={() => toStatus(item.id)}
              >
                {item.status ? "Active" : "Inactive"}
              </Button>

              <Space style={{ width: "100%", justifyContent: "space-between" }}>
                <Button type="link" onClick={() => startEdit(item.id, item.title)} style={{ color: textColor }}>
                  Edit
                </Button>
                <Button type="link" danger onClick={() => deleteUser(item.id)}>
                  Delete
                </Button>
                <Button type="link" onClick={() => setCurrentItem(item)} style={{ color: textColor }}>
                  Info
                </Button>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

       <Modal
        open={!!currentItem}
        onCancel={() => setCurrentItem(null)}
        footer={null}
        title="Task Info"
        bodyStyle={{ background: cardBg, color: textColor }}
      >
        {currentItem && (
          <div>
               <Image
                src={currentItem.image}
                alt={currentItem.title}
                width="100%"
                height={200}
                style={{ objectFit: "cover", borderRadius: 12, marginBottom: 16 }}
                preview={false}
              />
            
            <Text strong style={{ display: "block", marginBottom: 8, color: textColor }}>
              Title: {currentItem.title}
            </Text>
            <Text style={{ display: "block", marginBottom: 8, color: textColor }}>
              Status: {currentItem.status ? "Active" : "Inactive"}
            </Text>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default SyncPage;
