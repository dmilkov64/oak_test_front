import React from 'react';
import { Layout, Menu, theme } from 'antd';
import { NavLink, Outlet } from 'react-router';

const { Header, Content, Footer } = Layout;

const items = [
  {
    key: 1,
    label: <NavLink to="/category">Категории</NavLink>,
  },
  {
    key: 2,
    label: <NavLink to="/product">Продукты</NavLink>,
  }
];

const App: React.FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{'height': '100vh', margin: '0px'}}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          items={items}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content style={{ padding: '0 48px', overflow: 'auto' }}>
        <div
          style={{
            background: colorBgContainer,
            minHeight: 280,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Тестовое задание ОЭК ©{new Date().getFullYear()} Created by Milkov Dmitry
      </Footer>
    </Layout>
  );
};

export default App;