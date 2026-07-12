import React, { useState, useEffect } from 'react';
import { Layout, Menu, Drawer, Button, Typography, Avatar } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    MenuOutlined, DashboardOutlined, SafetyCertificateOutlined,
    UserOutlined, ToolOutlined, LogoutOutlined
} from '@ant-design/icons';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

const AdminLayout = () => {
    const [mobileDrawerVisible, setMobileDrawerVisible] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const menuItems = [
        { key: '/admin/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
        { key: '/admin/verification', icon: <SafetyCertificateOutlined />, label: 'Shop Verifications' },
        { key: '/admin/users', icon: <UserOutlined />, label: 'Manage Users' },
        { key: '/admin/mechanics', icon: <ToolOutlined />, label: 'Manage Mechanics' },
        { type: 'divider' },
        { key: '/', icon: <LogoutOutlined style={{ color: '#ef4444' }} />, label: <span style={{ color: '#ef4444' }}>Log Out</span> },
    ];

    const sidebarContent = (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
                <Avatar size={64} style={{ background: '#10b981', marginBottom: '12px' }}>ADMIN</Avatar>
                <Title level={5} style={{ margin: 0, color: '#fff' }}>Super Admin</Title>
                <Text style={{ color: '#94a3b8', fontSize: '13px' }}>Platform Manager</Text>
            </div>

            <Menu
                mode="inline"
                selectedKeys={[location.pathname]}
                items={menuItems}
                style={{ flex: 1, borderRight: 0, paddingTop: '12px' }}
                onClick={(e) => {
                    if (e.key === '/') {
                         navigate('/');
                    } else {
                        setMobileDrawerVisible(false);
                        navigate(e.key);
                    }
                }}
            />
        </div>
    );

    return (
        <Layout style={{ minHeight: '100vh', background: 'transparent' }}>
            {!isMobile && (
                <Sider width={280} trigger={null} style={{ background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(16px)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
                    {sidebarContent}
                </Sider>
            )}

            <Drawer
                title={<span style={{ fontWeight: 'bold' }}>Admin Control</span>}
                placement="left"
                onClose={() => setMobileDrawerVisible(false)}
                open={mobileDrawerVisible}
                styles={{ body: { padding: 0 } }}
                width={280}
            >
                {sidebarContent}
            </Drawer>

            <Layout style={{ background: 'transparent' }}>
                <Header style={{ background: 'transparent', padding: '0 24px', display: 'flex', alignItems: 'center', height: '80px' }}>
                    {isMobile && (
                        <Button
                            type="text"
                            icon={<MenuOutlined style={{ fontSize: '24px', color: '#fff' }} />}
                            onClick={() => setMobileDrawerVisible(true)}
                        />
                    )}
                    <div style={{ marginLeft: isMobile ? '16px' : 0 }}>
                        <Title level={4} style={{ margin: 0, color: '#fff' }}>Admin Console</Title>
                    </div>
                </Header>
                <Content style={{ margin: '0 24px 24px', overflow: 'initial' }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default AdminLayout;
