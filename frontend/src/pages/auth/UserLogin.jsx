import React, { useState, useContext } from 'react';
import { Form, Input, Button, Typography, message, Divider } from 'antd';
import { UserOutlined, PhoneOutlined, LockOutlined, MailOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';
import { auth } from '../../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification } from 'firebase/auth';

const { Title, Text } = Typography;

const UserLogin = () => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const [loading, setLoading] = useState(false);
    const [isRegister, setIsRegister] = useState(false);
    const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
    const [resetEmail, setResetEmail] = useState('');
    const [verificationSent, setVerificationSent] = useState(false);
    const [tempValues, setTempValues] = useState(null);

    const handleAuth = async (values) => {
        setLoading(true);
        try {
            if (isRegister) {
                // 1. Create account in Firebase
                const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
                
                // 2. Send Firebase Verification Email (Native Google Service)
                await sendEmailVerification(userCredential.user);
                
                setTempValues(values);
                setVerificationSent(true);
                message.success('Verification link sent to your email! Please check your inbox.');
            } else {
                // Sign In
                const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
                
                // Check if email is verified
                if (!userCredential.user.emailVerified) {
                    await sendEmailVerification(userCredential.user);
                    setVerificationSent(true);
                    return message.warning('Please verify your email first. A new link has been sent.');
                }

                await login(userCredential.user);
                message.success('Login successful!');
                navigate('/user/dashboard');
            }
        } catch (error) {
            console.error(error);
            let msg = 'Authentication failed';
            if (error.code === 'auth/email-already-in-use') msg = 'Email is already registered.';
            if (error.code === 'auth/invalid-credential') msg = 'Incorrect email or password.';
            message.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyStatus = async () => {
        setLoading(true);
        try {
            // Reload user to get latest verification status from Firebase
            await auth.currentUser.reload();
            if (auth.currentUser.emailVerified) {
                // Sync with MongoDB
                await login(auth.currentUser, {
                    firstName: tempValues.firstName,
                    lastName: tempValues.lastName,
                    phoneNumber: tempValues.phoneNumber,
                    email: tempValues.email,
                    role: 'user'
                });
                message.success('Email verified! Redirecting...');
                navigate('/user/dashboard');
            } else {
                message.error('Email not verified yet. Please check your inbox and click the link.');
            }
        } catch (error) {
            message.error('Error checking status');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!resetEmail) {
            return message.error("Please enter your email to reset password.");
        }
        setLoading(true);
        try {
            await sendPasswordResetEmail(auth, resetEmail);
            message.success('Password reset email sent! Check your inbox.');
            setForgotPasswordMode(false);
        } catch (error) {
            message.error(error.message);
        }
        setLoading(false);
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
            <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} 
                style={{ width: '100%', maxWidth: '440px' }}
            >
                <div className="glass-panel" style={{ padding: '48px 40px' }}>
                    <motion.div layout style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <div style={{ 
                            width: '72px', height: '72px', borderRadius: '20px', 
                            background: 'rgba(59, 130, 246, 0.1)', display: 'inline-flex', 
                            alignItems: 'center', justifyContent: 'center', marginBottom: '20px',
                            boxShadow: '0 10px 20px rgba(59, 130, 246, 0.1)'
                        }}>
                            <UserOutlined style={{ fontSize: '32px', color: 'var(--primary-color)' }} />
                        </div>
                        <Title level={2} style={{ margin: 0, fontWeight: 700 }} className="text-gradient-blue">
                            {verificationSent ? 'Check Email' : isRegister ? 'Join the Network' : 'Welcome Back'}
                        </Title>
                        <Text style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                            {verificationSent ? `A verification link was sent to ${tempValues?.email}` : isRegister ? 'Create your driver account' : 'Enter your credentials to continue'}
                        </Text>
                    </motion.div>

                    <AnimatePresence mode="wait">
                        {verificationSent ? (
                            <motion.div 
                                key="verify" 
                                initial={{ opacity: 0, x: 10 }} 
                                animate={{ opacity: 1, x: 0 }} 
                                exit={{ opacity: 0, x: -10 }}
                                style={{ textAlign: 'center' }}
                            >
                                <div style={{ marginBottom: '32px' }}>
                                    <div style={{ 
                                        width: '64px', height: '64px', borderRadius: '50%', 
                                        background: 'rgba(16, 185, 129, 0.1)', display: 'inline-flex', 
                                        alignItems: 'center', justifyContent: 'center', marginBottom: '20px'
                                    }}>
                                        <MailOutlined style={{ fontSize: '24px', color: '#10b981' }} />
                                    </div>
                                    <Text style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                                        Please click the link in the email we sent you to activate your account.
                                    </Text>
                                </div>
                                <Button 
                                    type="primary" 
                                    size="large" 
                                    block 
                                    loading={loading} 
                                    onClick={handleVerifyStatus}
                                    style={{ height: '48px' }}
                                >
                                    I Have Verified My Email
                                </Button>
                                <Button 
                                    type="link" 
                                    block 
                                    onClick={() => setVerificationSent(false)}
                                    style={{ marginTop: '12px', color: 'var(--text-secondary)' }}
                                >
                                    Back to details
                                </Button>
                            </motion.div>
                        ) : !forgotPasswordMode ? (
                            <motion.div 
                                key={isRegister ? "reg" : "login"} 
                                initial={{ opacity: 0, x: 10 }} 
                                animate={{ opacity: 1, x: 0 }} 
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Form layout="vertical" onFinish={handleAuth} requiredMark={false}>
                                    {isRegister && (
                                        <div style={{ display: 'flex', gap: '16px' }}>
                                            <Form.Item name="firstName" rules={[{ required: true, message: 'First name required' }]} style={{ flex: 1 }}>
                                                <Input placeholder="First Name" />
                                            </Form.Item>
                                            <Form.Item name="lastName" style={{ flex: 1 }}>
                                                <Input placeholder="Last Name" />
                                            </Form.Item>
                                        </div>
                                    )}
                                    <Form.Item name="email" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}>
                                        <Input prefix={<MailOutlined style={{ color: 'var(--text-secondary)' }} />} placeholder="Email Address" />
                                    </Form.Item>

                                    {isRegister && (
                                        <Form.Item name="phoneNumber" rules={[{ required: true, message: 'Phone required' }]}>
                                            <Input prefix={<PhoneOutlined style={{ color: 'var(--text-secondary)' }} />} placeholder="Phone Number" />
                                        </Form.Item>
                                    )}

                                    <Form.Item name="password" rules={[{ required: true, message: 'Password required' }]}>
                                        <Input.Password prefix={<LockOutlined style={{ color: 'var(--text-secondary)' }} />} placeholder="Password" />
                                    </Form.Item>

                                    {!isRegister && (
                                        <div style={{ textAlign: 'right', marginBottom: '24px', marginTop: '-8px' }}>
                                            <Button type="link" style={{ padding: 0, color: 'var(--text-secondary)', fontSize: '13px' }} onClick={() => setForgotPasswordMode(true)}>
                                                Forgot Password?
                                            </Button>
                                        </div>
                                    )}

                                    <Button type="primary" htmlType="submit" size="large" block loading={loading} style={{ marginTop: isRegister ? '12px' : 0 }}>
                                        {isRegister ? 'Create Account' : 'Sign In'}
                                    </Button>
                                </Form>

                                <div style={{ textAlign: 'center', marginTop: '32px' }}>
                                    <Text style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                                        {isRegister ? 'Already have an account?' : "New to the platform?"}{' '}
                                        <a style={{ color: 'var(--primary-color)', fontWeight: 600 }} onClick={() => setIsRegister(!isRegister)}>
                                            {isRegister ? 'Log in' : 'Create an account'}
                                        </a>
                                    </Text>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="forgot" 
                                initial={{ opacity: 0, x: 20 }} 
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <Title level={4} style={{ textAlign: 'center', marginBottom: '12px' }}>Reset Password</Title>
                                <Text style={{ display: 'block', textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '14px', lineHeight: '1.6' }}>
                                    Enter your account email. We'll send a secure link to reset your password.
                                </Text>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <Input
                                        prefix={<MailOutlined style={{ color: 'var(--text-secondary)' }} />}
                                        placeholder="Email Address"
                                        value={resetEmail}
                                        onChange={(e) => setResetEmail(e.target.value)}
                                    />
                                    <Button type="primary" size="large" block loading={loading} onClick={handleResetPassword}>
                                        Send Reset Link
                                    </Button>
                                    <Button type="link" block onClick={() => setForgotPasswordMode(false)} style={{ color: 'var(--text-secondary)' }}>
                                        Back to Login
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <Divider style={{ margin: '32px 0', borderColor: 'rgba(255,255,255,0.06)' }} />

                    <div style={{ textAlign: 'center' }}>
                        <Button 
                            type="text" 
                            onClick={() => navigate('/')} 
                            style={{ color: 'var(--text-secondary)', fontSize: '13px' }}
                            icon={<ArrowLeftOutlined style={{ fontSize: '12px' }} />}
                        >
                            Back to Selection
                        </Button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default UserLogin;
