import React from 'react';
import { Menu, Typography } from 'antd';
import {
  HomeOutlined,
  ShoppingOutlined,
  LoginOutlined,
  UserAddOutlined,
  UserOutlined,
  ProfileOutlined,
  ShoppingCartOutlined,
  DashboardOutlined,
  LogoutOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getUser, isAuthenticated, removeToken } from '../utils/auth';

const { Title } = Typography;

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  const landingMenu = [
    {
      label: 'Home',
      key: 'home',
      icon: <HomeOutlined />,
      onClick: () => navigate('/'),
    },
    {
      label: 'Products',
      key: 'products',
      icon: <AppstoreOutlined />,
      onClick: () => navigate('/products'),
    },
    {
      label: 'Login',
      key: 'login',
      icon: <LoginOutlined />,
      onClick: () => navigate('/login'),
    },
    {
      label: 'Signup',
      key: 'signup',
      icon: <UserAddOutlined />,
      onClick: () => navigate('/register'),
    },
  ];

  const userMenu = [
    {
      label: 'Home',
      key: 'home',
      icon: <HomeOutlined />,
      onClick: () => navigate('/'),
    },
    {
      label: 'Profile',
      key: 'profile',
      icon: <UserOutlined />,
      onClick: () => navigate('/profile'),
    },
    {
      label: 'Products',
      key: 'products',
      icon: <AppstoreOutlined />,
      onClick: () => navigate('/products'),
    },
    {
      label: 'Orders',
      key: 'orders',
      icon: <ShoppingCartOutlined />,
      onClick: () => navigate('/orders'),
    },
    {
      label: 'Logout',
      key: 'logout',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  const adminMenu = [
    {
      label: 'Home',
      key: 'home',
      icon: <HomeOutlined />,
      onClick: () => navigate('/'),
    },
    {
      label: 'Dashboard',
      key: 'dashboard',
      icon: <DashboardOutlined />,
      onClick: () => navigate('/admin/dashboard'),
    },
    {
      label: 'Products',
      key: 'adminProducts',
      icon: <AppstoreOutlined />,
      onClick: () => navigate('/admin/products'),
    },
    {
      label: 'Orders',
      key: 'adminOrders',
      icon: <ShoppingOutlined />,
      onClick: () => navigate('/admin/orders'),
    },
    {
      label: 'Logout',
      key: 'logout',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  let menuItems = landingMenu;
  if (isAuthenticated()) {
    if (user?.role === 'admin') menuItems = adminMenu;
    else menuItems = userMenu;
  }

  return (
    <div
      style={{
        background:
          'linear-gradient(90deg, #001529 0%, #004080 50%, #1890ff 100%)',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.25)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        width: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '0 40px',
        }}
      >
        <div
          style={{
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
          }}
          onClick={() => navigate('/')}
        >
          <Title
            level={4}
            style={{
              color: 'white',
              margin: 0,
              letterSpacing: '1px',
              fontWeight: 700,
            }}
          >
            MyStore
          </Title>
        </div>

        <Menu
          mode="horizontal"
          theme="dark"
          selectable={false}
          items={menuItems}
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '25px',
            borderBottom: 'none',
            fontSize: '15.5px',
            fontWeight: 500,
            background: 'transparent',
            flex: 1,
          }}
        />
      </div>
    </div>
  );
};

export default Navbar;
