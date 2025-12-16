import React, { useState } from "react";
import { useAtom } from "jotai";
import {
  filteredUsersAtom,
  inpTitleAtom,
  editIdAtom,
  addUserAtom,
  deleteUserAtom,
  startEditAtom,
  saveEditAtom,
  toggleActiveAtom,
  setSearchAtom,
  setFilterAtom,
} from "../../store/jotai/sync";
import { Input, Button, Select, Card, List, Space, Typography, Switch, Modal, Tag } from "antd";
import { useTheme } from "../../pages/Context/darc-mode";

const { Title, Text } = Typography;
const { Option } = Select;

const SyncPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [users] = useAtom(filteredUsersAtom);
  const [inpTitle, setInpTitle] = useAtom(inpTitleAtom);
  const [editId] = useAtom(editIdAtom);

  const [, addUser] = useAtom(addUserAtom);
  const [, deleteUser] = useAtom(deleteUserAtom);
  const [, startEdit] = useAtom(startEditAtom);
  const [, saveEdit] = useAtom(saveEditAtom);
  const [, toggleActive] = useAtom(toggleActiveAtom);
  const [, setSearch] = useAtom(setSearchAtom);
  const [, setFilter] = useAtom(setFilterAtom);

  const [searchInput, setSearchInput] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const handleSearch = (e) => {
    setSearchInput(e.target.value);
    setSearch(e.target.value);
  };

   const bg = isDark ? "#1e1e1e" : "#ffffffff";
  const cardBg = isDark ? "#2b2b2b" : "#fff";
  const textColor = isDark ? "#fff" : "#000";
  const secondaryText = isDark ? "#aaa" : "#555";
  const inputBg = isDark ? "#c2bbbbff" : "#fff";
  const borderColor = isDark ? "#555" : "#d9d9d9";

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 24, background: bg, minHeight: "100vh" }}>
 
       <Card style={{ marginBottom: 16, background: cardBg, borderColor }}>
        <Space wrap style={{ width: "100%", justifyContent: "space-between" }}>
          <Input
            placeholder="Search user"
            value={searchInput}
            onChange={handleSearch}
            style={{ maxWidth: 260, background: inputBg, color: textColor, borderColor }}
            allowClear
          />
          <Select
            defaultValue="all"
            style={{ width: 160, background: inputBg, color: textColor }}
            onChange={(value) => setFilter(value)}
            dropdownStyle={{ background: cardBg, color: textColor }}
          >
            <Option value="all">All</Option>
            <Option value="active">Active</Option>
            <Option value="inactive">Inactive</Option>
          </Select>
        </Space>
      </Card>

       <Card style={{ marginBottom: 16, background: cardBg, borderColor }}>
        <Space style={{ width: "100%" }}>
          <Input
            placeholder="User title"
            value={inpTitle}
            onChange={(e) => setInpTitle(e.target.value)}
            style={{ background: inputBg, color: textColor, borderColor }}
          />
          <Button type="primary" onClick={editId ? saveEdit : addUser}>
            {editId ? "Save" : "Add"}
          </Button>
        </Space>
      </Card>

       <Card style={{ background: cardBg, borderColor }}>
        <List
          dataSource={users}
          locale={{ emptyText: <Text style={{ color: secondaryText }}>No users</Text> }}
          renderItem={(user) => (
            <List.Item
              actions={[
                <Button size="small"   onClick={() => startEdit({ id: user.id, title: user.title })}>
                  Edit
                </Button>,
                <Button size="small" danger onClick={() => deleteUser(user.id)}>Delete</Button>,
                <Button size="small" type="link" style={{ color: textColor }} onClick={() => setCurrentUser(user)}>Info</Button>
              ]}
              style={{
                background: cardBg,
                color: textColor,
                marginBottom: 8,
                borderRadius: 8,
                border: `1px solid ${borderColor}`,
              }}
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Text strong style={{ color: textColor }}>{user.title}</Text>
                    {user.active ? <Tag color="green">Active</Tag> : <Tag color="red">Inactive</Tag>}
                  </Space>
                }
                description={
                  <Space>
                    <Text style={{ color: secondaryText }}>Status</Text>
                    <Switch checked={user.active} onChange={() => toggleActive(user.id)} />
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      </Card>

       <Modal
        open={!!currentUser}
        title="User info"
        onCancel={() => setCurrentUser(null)}
        footer={null}
        bodyStyle={{ background: cardBg, color: textColor }}
      >
        {currentUser && (
          <Space direction="vertical">
            <Text style={{ color: textColor }}><b>Title:</b> {currentUser.title}</Text>
            <Text style={{ color: textColor }}><b>Status:</b> {currentUser.active ? "Active" : "Inactive"}</Text>
          </Space>
        )}
      </Modal>
    </div>
  );
};

export default SyncPage;
