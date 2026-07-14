import React, { useState } from "react";
import {
  Layout,
  Menu,
  Card,
  Button,
} from "antd";

import {
  MenuOutlined,
  HomeOutlined,
  UserOutlined,
  SettingOutlined,
  MailOutlined,
} from "@ant-design/icons";

import "./App.css";

const { Header, Sider, Content, Footer } = Layout;

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className="layout">
      {/* Sidebar */}
      <Sider collapsible collapsed={collapsed}>
        <div className="logo">Menu</div>

        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            {
              key: "1",
              icon: <HomeOutlined />,
              label: "Home",
            },
            {
              key: "2",
              icon: <UserOutlined />,
              label: "Profile",
            },
            {
              key: "3",
              icon: <MailOutlined />,
              label: "Messages",
            },
            {
              key: "4",
              icon: <SettingOutlined />,
              label: "Settings",
            },
          ]}
        />
      </Sider>

      <Layout>
        {/* Header */}
        <Header className="header">
          <Button
            icon={<MenuOutlined />}
            onClick={() => setCollapsed(!collapsed)}
          >
            Menu
          </Button>

          <h2>My Dashboard</h2>

          <Button type="primary">Login</Button>
        </Header>

        {/* Content */}
        <Content className="content">
          <div className="cards">
            <Card title="Students">
              <h1>250</h1>
            </Card>

            <Card title="Teachers">
              <h1>40</h1>
            </Card>

            <Card title="Courses">
              <h1>18</h1>
            </Card>
          </div>

          <Card title="About Dashboard">
            <p>
             Hello, this is a simple dashboard .
            </p>
          </Card>
        </Content>

        {/* Footer */}
        <Footer className="footer">
          Herald College Kathmandu , 2026
        </Footer>
      </Layout>
    </Layout>
  );
}

export default App;