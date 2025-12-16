import React from "react";
import { Layout, Menu, Switch } from "antd";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useTheme } from "../pages/Context/darc-mode";

const { Header, Content } = Layout;

const routes = [
  { path: "/ReduxLayout", label: "Redux" },
  { path: "/ZustandLayout", label: "Zustand" },
  { path: "/JotaiLayout", label: "Jotai" },
  { path: "/MobxLayout", label: "MobX" },
  { path: "/Context", label: "Context" },
];

const LayoutAntd = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const activeRoute = routes.find(r => location.pathname.startsWith(r.path))?.path;

  return (
    <Layout style={{ minHeight: "100vh", background: theme == "dark" ? "#1e1e1e" : "#fff" }}>
  <Header
  style={{
    width: "100%",
    padding: "0",
    display: "flex",
    justifyContent: "center",   
    alignItems: "center",
    background: theme === "dark" ? "#1e1e1e" : "#fff",
    boxShadow: theme === "dark" ? "0 2px 8px #00000050" : "0 2px 8px #f0f0f0",
  }}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "20px",       
    }}
  >
    <Menu
      theme="light"
      mode="horizontal"
      selectedKeys={[activeRoute]}
      style={{
        display: "flex",
        background: "transparent",
        borderBottom: "none",
      }}
    >
      {routes.map(r => (
        <Menu.Item key={r.path}>
          <NavLink to={r.path}>{r.label}</NavLink>
        </Menu.Item>
      ))}
    </Menu>

    <Switch
      checked={theme === "dark"}
      onChange={toggleTheme}
      checkedChildren="🌞"
      unCheckedChildren="🌙"
    />
  </div>
</Header>




      <Content style={{ padding: "24px" }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default LayoutAntd;
