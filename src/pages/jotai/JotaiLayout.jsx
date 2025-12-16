import { Tabs, Typography, Layout, Card } from "antd";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useTheme } from "../Context/darc-mode";

const { Title, Text } = Typography;
const { Content } = Layout;

const ReduxLayout = () => {
  const location = useLocation();
  const { theme } = useTheme();

  const isDark = theme === "dark";

  return (
    <Layout
      style={{
        minHeight: "100vh",
        background: isDark ? "#141414" : "#ffffffff",
        padding: 24,
      }}
    >
      <Content style={{ maxWidth: 1200, margin: "0 auto" }}>
         <div style={{ marginBottom: 16 }}>
          <Title
            level={2}
            style={{ margin: 5, color: isDark ? "#fff" : "#000" }}
          >
            Jotai
          </Title>
            <Title
            level={4}
            style={{ margin: 5, color: isDark ? "#fff" : "#afaeaeff" }}
          >
            State management
          </Title>
           
        </div>

         <Card
          bodyStyle={{ padding: "0 16px" }}
          style={{
            marginBottom: 16,
            background: isDark ? "#1f1f1f" : "#fff",
            borderColor: isDark ? "#303030" : "#f0f0f0",
          }}
        >
          <Tabs
            activeKey={location.pathname}
            size="large"
            items={[
              {
                key: "/Jotaisync",
                label: <NavLink to="/Jotaisync">Sync Jotai</NavLink>,
              },
              {
                key: "/Jotaiasync",
                label: <NavLink to="/Jotaiasync">Async Jotai</NavLink>,
              },
            ]}
          />
        </Card>

          
      </Content>
    </Layout>
  );
};

export default ReduxLayout;
