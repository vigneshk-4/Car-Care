import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Typography, message, Card } from 'antd';
import { UserOutlined, MailOutlined, IdcardOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

const { Title, Text } = Typography;

const ProfileSetup = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (!userInfo) {
            navigate('/auth/user');
        } else {
            setUser(userInfo);
        }
    }, [navigate]);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            
            // Update local storage with full info
            const updatedUser = { ...user, ...data };
            localStorage.setItem('userInfo', JSON.stringify(updatedUser));
            
            message.success('Profile updated successfully!');
            navigate('/user/dashboard');
        } catch (error) {
            console.error(error);
            message.error(error.response?.data?.message || 'Failed to update profile');
        }
        setLoading(false);
    };

    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.5 }}
                style={{ width: '100%', maxWidth: '500px' }}
            >
                <Card className="glass-panel" bordered={false} style={{ background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <Title level={2} style={{ color: '#fff', marginBottom: '8px' }}>Complete Your Profile</Title>
                        <Text style={{ color: '#94a3b8' }}>Please provide your details to continue</Text>
                    </div>

                    <Form layout="vertical" onFinish={onFinish} size="large">
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <Form.Item 
                                name="firstName" 
                                label={<span style={{ color: '#94a3b8' }}>First Name</span>}
                                rules={[{ required: true, message: 'Required' }]}
                                style={{ flex: 1 }}
                            >
                                <Input prefix={<IdcardOutlined />} placeholder="John" style={{ background: 'rgba(15, 23, 42, 0.6)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)' }} />
                            </Form.Item>
                            <Form.Item 
                                name="lastName" 
                                label={<span style={{ color: '#94a3b8' }}>Last Name</span>}
                                rules={[{ required: true, message: 'Required' }]}
                                style={{ flex: 1 }}
                            >
                                <Input prefix={<IdcardOutlined />} placeholder="Doe" style={{ background: 'rgba(15, 23, 42, 0.6)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)' }} />
                            </Form.Item>
                        </div>

                        <Form.Item 
                            name="email" 
                            label={<span style={{ color: '#94a3b8' }}>Email Address</span>}
                            rules={[
                                { required: true, message: 'Email is required' },
                                { type: 'email', message: 'Enter a valid email' }
                            ]}
                        >
                            <Input prefix={<MailOutlined />} placeholder="john.doe@example.com" style={{ background: 'rgba(15, 23, 42, 0.6)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)' }} />
                        </Form.Item>

                        <Form.Item style={{ marginTop: '24px' }}>
                            <Button type="primary" htmlType="submit" block loading={loading} style={{ height: '48px', fontWeight: 'bold' }}>
                                Finish Setup
                            </Button>
                        </Form.Item>
                    </Form>
                </Card>
            </motion.div>
        </div>
    );
};

export default ProfileSetup;
