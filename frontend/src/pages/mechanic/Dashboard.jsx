import React, { useContext, useEffect, useState } from 'react';
import { Row, Col, Typography, Button, Space, Badge, message, Result } from 'antd';
import { EnvironmentOutlined, CheckCircleOutlined, CloseCircleOutlined, CarOutlined, PhoneOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const { Title, Text } = Typography;

const MechanicDashboard = () => {
    const navigate = useNavigate();
    const { api, socket, user } = useContext(AuthContext);
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        if (!socket || !user?.isVerified) return;

        // Listen for new booking requests via socket
        socket.on('newBooking', (booking) => {
            message.info('New service request nearby!');
            setRequests(prev => [booking, ...prev]);
        });

        // Listen for orders taken by others
        socket.on('orderTaken', (bookingId) => {
            setRequests(prev => prev.filter(r => r._id !== bookingId));
        });

        return () => {
            socket.off('newBooking');
            socket.off('orderTaken');
        };
    }, [socket, user]);

    const handleAccept = async (bookingId) => {
        try {
            await api.put(`/bookings/${bookingId}/status`, { 
                status: 'Mechanic Assigned',
                mechanicId: user?._id 
            });

            socket.emit('acceptBooking', { 
                bookingId, 
                mechanicId: user?._id 
            });

            message.success('Booking Accepted!');
            navigate(`/mechanic/order/${bookingId}`);
        } catch (error) {
            console.error(error);
            message.error('Failed to accept booking');
        }
    };

    const handleSkip = (bookingId) => {
        setRequests(prev => prev.filter(r => r._id !== bookingId));
    };

    // If mechanic is not verified, show a pending screen
    if (user && !user.isVerified) {
        return (
            <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <Card className="glass-panel" style={{ textAlign: 'center', padding: '48px', maxWidth: '500px', border: '1px solid rgba(245,158,11,0.3)' }}>
                        <div style={{ width: '80px', height: '80px', background: 'rgba(245,158,11,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                            <SafetyCertificateOutlined style={{ fontSize: '40px', color: '#f59e0b' }} />
                        </div>
                        <Title level={3} style={{ color: '#fff', marginBottom: '16px' }}>Verification Pending</Title>
                        <Text style={{ color: '#94a3b8', display: 'block', marginBottom: '32px', fontSize: '16px' }}>
                            Your workshop details are being reviewed by our administrators. You will be able to receive service requests as soon as your account is verified.
                        </Text>
                        <Badge status="warning" text={<Text style={{ color: '#f59e0b' }}>Status: Under Review</Text>} />
                        <Divider style={{ borderColor: 'rgba(255,255,255,0.05)' }} />
                        <Button type="link" onClick={() => window.location.reload()} style={{ color: '#3b82f6' }}>Check Status</Button>
                    </Card>
                </motion.div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                    <div>
                        <Title level={2} style={{ color: '#fff', margin: 0 }}>Mechanic Dashboard</Title>
                        <Text style={{ color: '#94a3b8' }}>Shop: {user?.shopName || 'Independent Partner'}</Text>
                    </div>
                    <Badge status="processing" text={<Text style={{ color: '#10b981' }}>Active & Ready</Text>} />
                </div>

                <Title level={4} style={{ color: '#94a3b8', marginBottom: '24px', fontWeight: 400 }}>
                    Incoming Requests ({requests.length})
                </Title>

                <AnimatePresence>
                    {requests.map((request) => (
                        <motion.div key={request._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
                            <div className="glass-panel" style={{ padding: '24px', marginBottom: '20px', border: '1px solid rgba(59,130,246,0.2)' }}>
                                <Row gutter={24} align="middle">
                                    <Col xs={24} md={16}>
                                        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                                            <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <CarOutlined style={{ fontSize: '28px', color: '#3b82f6' }} />
                                            </div>
                                            <div>
                                                <Title level={4} style={{ color: '#fff', margin: '0 0 4px 0' }}>{request.serviceId?.name}</Title>
                                                <Space direction="vertical" size={2}>
                                                    <Text style={{ color: '#94a3b8' }}>
                                                        <EnvironmentOutlined /> {request.userLocation?.address}
                                                    </Text>
                                                    <Text style={{ color: '#94a3b8' }}>
                                                        Vehicle: {request.vehicleId?.make} {request.vehicleId?.model}
                                                    </Text>
                                                    <Text style={{ color: '#10b981', fontWeight: 600 }}>
                                                        <PhoneOutlined /> Customer: {request.userId?.firstName} • {request.userId?.phoneNumber}
                                                    </Text>
                                                    
                                                    {request.answers && request.answers.length > 0 && (
                                                        <div style={{ marginTop: '12px', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid #3b82f6' }}>
                                                            <Text style={{ color: '#fff', fontSize: '13px', display: 'block', marginBottom: '8px', fontWeight: 500 }}>Diagnostic Responses:</Text>
                                                            {request.answers.map((ans, idx) => (
                                                                <div key={idx} style={{ marginBottom: '6px' }}>
                                                                    <Text style={{ color: '#94a3b8', fontSize: '12px', display: 'block', lineHeight: '1.2' }}>Q: {ans.question}</Text>
                                                                    <Text style={{ color: '#f8fafc', fontSize: '13px', display: 'block' }}>A: {String(ans.answer)}</Text>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </Space>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col xs={24} md={8}>
                                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '16px' }}>
                                            <Button danger ghost icon={<CloseCircleOutlined />} onClick={() => handleSkip(request._id)} style={{ borderRadius: '8px' }}>Skip</Button>
                                            <Button type="primary" icon={<CheckCircleOutlined />} onClick={() => handleAccept(request._id)} style={{ borderRadius: '8px', padding: '0 24px' }}>Accept Order</Button>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {requests.length === 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '60px' }}>
                        <div style={{ width: '80px', height: '80px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                            <Badge status="default" dot style={{ scale: 3 }}>
                                <EnvironmentOutlined style={{ fontSize: '32px', color: '#475569' }} />
                            </Badge>
                        </div>
                        <Title level={4} style={{ color: '#475569', fontWeight: 500 }}>Scanning for nearby requests...</Title>
                        <Text style={{ color: '#334155' }}>Orders will appear here as soon as they are placed.</Text>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

// Help helper for shared styles
const Card = ({ children, style, className }) => <div className={className} style={{ ...style }}>{children}</div>;
const Divider = ({ style }) => <div style={{ borderBottom: '1px solid #333', margin: '20px 0', ...style }} />;

export default MechanicDashboard;
