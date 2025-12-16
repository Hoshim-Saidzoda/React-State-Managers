import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAtom } from "jotai";
import {
  fetchUsersAtom,
  filteredUsersAtom,
  addUserAtom,
  editUserAtom,
  deleteUserAtom,
  toggleActiveAtom,
  searchAtom,
  selectAtom
} from "../../store/jotai/async";
import { Card, Row, Col, Button, Input, Space, Image, Modal } from "antd";
import { useTheme } from "../../pages/Context/darc-mode";

const AsyncPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [users] = useAtom(filteredUsersAtom);
  const [, fetchUsers] = useAtom(fetchUsersAtom);
  const [, addUser] = useAtom(addUserAtom);
  const [, editUser] = useAtom(editUserAtom);
  const [, deleteUser] = useAtom(deleteUserAtom);
  const [, toggleActive] = useAtom(toggleActiveAtom);
  const [search, setSearch] = useAtom(searchAtom);
  const [select, setSelect] = useAtom(selectAtom);

  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState({ img: "", name: "" });
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const openModal = (user = null) => {
    if (user) {
      setEditId(user.id);
      setForm({ img: user.image
         || 
        "", name: user.name });
    } else {
      setEditId(null);
      setForm({ img: "", name: "" });
    }
    setModalVisible(true);
  };

  const handleSubmit = () => {
     if (editId) {
      editUser({ id: editId, updates: form });
    } else {
      addUser(form);
    }
    setModalVisible(false);
    setForm({ img: "", name: "" });
    setEditId(null);
  };

  const filters = ["all", "active", "inactive"];

  return (
    <div style={{ padding: 20, background: isDark ? "#1e1e1e" : "#f5f5f5", minHeight: "100vh" }}>
      <Space style={{ marginBottom: 20, flexWrap: "wrap", gap: "8px" }}>
        <Button type="primary" onClick={() => openModal()}>
          Add User
        </Button>

        <Input
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            minWidth: 150,
            flex: "1 1 150px",
            background: isDark ? "#333" : "#fff",
            color: isDark ? "#fff" : "#000",
            borderColor: isDark ? "#555" : undefined,
          }}
        />

        <Space wrap>
          {filters.map(f => (
            <Button
              key={f}
              type={select == f ? "primary" : "default"}
              style={{
                textTransform: "capitalize",
                fontWeight: "bold",
                minWidth: 80,
                background: isDark && select ==
                 f ? "#555" : undefined,
                color: isDark ? "#fff" : undefined,
              }}
              onClick={() => setSelect(f)}
            >
              {f == "inactive" ? "Inactive" : f.charAt(0).toUpperCase() + f.slice(1)}
            </Button>
          ))}
        </Space>
      </Space>

      <Row gutter={[16, 16]}>
        {users.map(u => (
          <Col key={u.id} xs={24} sm={12} md={12} lg={8} xl={6}>
            <Card
              hoverable
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                borderRadius: 12,
                boxShadow: isDark ? "0 6px 15px rgba(0,0,0,0.7)" : "0 6px 15px rgba(0,0,0,0.1)",
                background: isDark ? "#2b2b2b" : "#fff",
                transition: "all 0.3s",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <Image
                src={u.image}
                alt={u.name}
                width={200}
                height={200}
                style={{ objectFit: "cover", borderRadius: 8, marginRight: 16 }}
                preview={false}
              />

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "15px" }}>
                  <h3 style={{ margin: 3, fontSize: 17, color: isDark ? "#fff" : "#000" }}>{u.name}</h3>
                  <Button
                    type={u.active ? "primary" : "default"}
                    danger={!u.active}
                    onClick={() => toggleActive(u.id)}
                  >
                    {u.active ? "Active" : "Inactive"}
                  </Button>
                </div>

                <Space style={{ marginTop: 8, flexWrap: "wrap" }}>
                  <Button size="small" type="link" onClick={() => openModal(u)} style={{ color: isDark ? "#fff" : undefined }}>Edit</Button>
                  <Button size="small" type="link" danger onClick={() => deleteUser(u.id)}>Delete</Button>
                  <Button size="small" type="link" onClick={() => navigate(`/async/${u.id}`)} style={{ color: isDark ? "#fff" : undefined }}>Info</Button>
                </Space>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={editId ? "Edit User" : "Add User"}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        okText={editId ? "Save" : "Add"}
        bodyStyle={{ background: isDark ? "#2b2b2b" : "#fff", color: isDark ? "#fff" : "#000" }}
      >
        <Input
          placeholder="Image URL"
          value={form.img}
          onChange={(e) => setForm({ ...form, img: e.target.value })}
          style={{ marginBottom: 12, background: isDark ? "#333" : "#fff", color: isDark ? "#fff" : "#000" }}
        />
        <Input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ background: isDark ? "#333" : "#fff", color: isDark ? "#fff" : "#000" }}
        />
      </Modal>
    </div>
  );
};

export default AsyncPage;
