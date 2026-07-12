import React, { useState, useEffect } from 'react';
import { Layout, Menu, Drawer, Button, Typography, Avatar, Switch } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  MenuOutlined, DashboardOutlined, CheckSquareOutlined, DollarOutlined, 
  SettingOutlined, LogoutOutlined, ToolOutlined 
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

const MechanicLayout = () => {
    const [mobileDrawerVisible, setMobileDrawerVisible] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [isOnline, setIsOnline] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const menuItems = [
        { key: '/mechanic/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
        { key: '/mechanic/jobs', icon: <CheckSquareOutlined />, label: 'My Jobs' },
        { key: '/mechanic/earnings', icon: <DollarOutlined />, label: 'Earnings' },
        { key: '/mechanic/settings', icon: <SettingOutlined />, label: 'Settings' },
        { type: 'divider' },
        { key: '/', icon: <LogoutOutlined style={{ color: '#ef4444' }}/>, label: <span style={{ color: '#ef4444' }}>Log Out</span> },
    ];

    const sidebarContent = (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
                <Avatar size={64} icon={<ToolOutlined />} style={{ background: '#ef4444', marginBottom: '12px' }} />
                <Title level={5} style={{ margin: 0, color: '#fff' }}>Mike Mechanic</Title>
                <Text style={{ color: '#94a3b8', fontSize: '13px' }}>Partner ID: #8839</Text>
                <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                     <Switch checked={isOnline} onChange={setIsOnline} style={{ background: isOnline ? '#10b981' : '#475569' }}/>
                     <Text style={{ color: isOnline ? '#10b981' : '#94a3b8', fontWeight: isOnline ? 600 : 400 }}>{isOnline ? 'Online' : 'Offline'}</Text>
                </div>
                <div style={{ marginTop: '12px' }}>
                    <Button type="link" size="small" style={{ color: '#ef4444' }} onClick={() => { setMobileDrawerVisible(false); navigate('/mechanic/profile'); }}>My Profile</Button>
                </div>
            </div>
            
            <Menu 
                mode="inline" 
                selectedKeys={[location.pathname]} 
                items={menuItems} 
                style={{ flex: 1, borderRight: 0, paddingTop: '12px' }}
                onClick={(e) => {
                    if(e.key !== '/') setMobileDrawerVisible(false);
                    navigate(e.key);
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
                title={<span style={{ fontWeight: 'bold' }}>Partner Menu</span>}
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
                       <Title level={4} style={{ margin: 0, color: '#fff' }}>Active Shift</Title>
                    </div>
                </Header>
                
                <Content style={{ margin: '0 24px 24px', overflow: 'initial' }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </Content>
            </Layout>
        </Layout>
    );
};

export default MechanicLayout;
