import React, { useState, useEffect } from 'react';
import { Layout, Menu, Drawer, Button, Typography, Avatar, Space } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  MenuOutlined, HomeOutlined, CarOutlined, ScheduleOutlined, 
  HistoryOutlined, DollarOutlined, StarOutlined, TagOutlined, 
  UserAddOutlined, QuestionCircleOutlined, LogoutOutlined, UserOutlined 
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

const UserLayout = () => {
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
        { key: '/user/dashboard', icon: <HomeOutlined />, label: 'Home' },
        { key: '/user/garage', icon: <CarOutlined />, label: 'Garage' },
        { key: '/user/scheduled', icon: <ScheduleOutlined />, label: 'Scheduled' },
        { key: '/user/history', icon: <HistoryOutlined />, label: 'Service History' },
        { key: '/user/payments', icon: <DollarOutlined />, label: 'Payments' },
        { key: '/user/subscription', icon: <StarOutlined />, label: 'Subscription' },
        { key: '/user/coupons', icon: <TagOutlined />, label: 'Coupon Code' },
        { key: '/user/referral', icon: <UserAddOutlined />, label: 'Referral' },
        { key: '/user/help', icon: <QuestionCircleOutlined />, label: 'Help' },
        { type: 'divider' },
        { key: '/', icon: <LogoutOutlined style={{ color: '#ef4444' }}/>, label: <span style={{ color: '#ef4444' }}>Log Out</span> },
    ];

    const sidebarContent = (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
                <Avatar size={64} icon={<UserOutlined />} style={{ background: '#3b82f6', marginBottom: '12px' }} />
                <Title level={5} style={{ margin: 0, color: '#fff' }}>John Doe</Title>
                <Text style={{ color: '#94a3b8', fontSize: '13px' }}>john.doe@example.com</Text>
                <div style={{ marginTop: '12px' }}>
                    <Button type="link" size="small" style={{ color: '#3b82f6' }} onClick={() => { setMobileDrawerVisible(false); navigate('/user/profile'); }}>My Profile</Button>
                </div>
            </div>
            
            <Menu 
                mode="inline" 
                selectedKeys={[location.pathname]} 
                items={menuItems} 
                style={{ flex: 1, borderRight: 0, paddingTop: '12px' }}
                onClick={(e) => {
                    setMobileDrawerVisible(false);
                    navigate(e.key);
                }}
            />
        </div>
    );

    return (
        <Layout style={{ minHeight: '100vh', background: 'transparent' }}>
            {/* Desktop Sider */}
            {!isMobile && (
                <Sider width={280} trigger={null} style={{ background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(16px)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
                    {sidebarContent}
                </Sider>
            )}

            {/* Mobile Drawer */}
            <Drawer
                title={<span style={{ fontWeight: 'bold' }}>Menu</span>}
                placement="left"
                onClose={() => setMobileDrawerVisible(false)}
                open={mobileDrawerVisible}
                styles={{ body: { padding: 0 } }}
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

export default UserLayout;
