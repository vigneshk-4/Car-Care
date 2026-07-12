import React, { useState, useContext } from 'react';
import { Form, Input, Button, Typography, message } from 'antd';
import { LockOutlined, MailOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';

const { Title, Text } = Typography;

const AdminLogin = () => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            // 1. Sign in with Firebase
            const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
            
            // 2. Sync with MongoDB to get role
            const userData = await login(userCredential.user);
            
            if (userData.role !== 'admin') {
                message.error('Access Denied: Not an administrator');
                // Optional: Sign out if not admin
                setLoading(false);
                return;
            }

            message.success('Welcome back, Admin!');
            navigate('/admin/dashboard');
        } catch (error) {
            console.error(error);
            message.error(error.code === 'auth/invalid-credential' ? 'Invalid Admin Credentials' : 'Login failed');
        }
        setLoading(false);
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ width: '100%', maxWidth: '400px', padding: '20px' }}>
                <div className="glass-panel" style={{ padding: '40px', border: '1px solid rgba(59,130,246,0.3)' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(59,130,246,0.1)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                            <SafetyCertificateOutlined style={{ fontSize: '32px', color: '#3b82f6' }} />
                        </div>
                        <Title level={3} style={{ color: '#fff', margin: 0 }}>Admin Portal</Title>
                        <Text style={{ color: '#94a3b8' }}>Authorized Personnel Only</Text>
                    </div>

                    <Form layout="vertical" onFinish={onFinish}>
                        <Form.Item name="email" rules={[{ required: true, type: 'email', message: 'Enter admin email' }]}>
                            <Input size="large" prefix={<MailOutlined style={{ color: '#64748b' }} />} placeholder="admin@example.com" autoComplete="username" style={{ background: 'rgba(15,23,42,0.6)', color: '#fff' }} />
                        </Form.Item>
                        <Form.Item name="password" rules={[{ required: true, message: 'Enter password' }]}>
                            <Input.Password size="large" prefix={<LockOutlined style={{ color: '#64748b' }} />} placeholder="Password" autoComplete="current-password" style={{ background: 'rgba(15,23,42,0.6)', color: '#fff' }} />
                        </Form.Item>
                        
                        <Button type="primary" htmlType="submit" size="large" block loading={loading} style={{ height: '54px', fontSize: '18px', background: '#3b82f6', border: 'none', borderRadius: '12px', marginTop: '16px' }}>
                            Log In to Console
                        </Button>
                    </Form>

                    <div style={{ textAlign: 'center', marginTop: '24px' }}>
                        <Button type="link" onClick={() => navigate('/')} style={{ color: '#64748b' }}>
                            &larr; Exit to Landing
                        </Button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
