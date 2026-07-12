import React, { useEffect, useState, useContext } from 'react';
import { Card, Typography, Row, Col, Button, Badge, Spin, Divider, Table, Tag, App } from 'antd';
import { SafetyCertificateOutlined, ShopOutlined, EnvironmentOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const { Title, Text } = Typography;

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { api, user } = useContext(AuthContext);
    const { message } = App.useApp();
    const [pendingMechanics, setPendingMechanics] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Essential: If user is not admin, they should not even see this component
        if (!user || user.role !== 'admin') {
            navigate('/auth/admin');
            return;
        }

        const fetchPending = async () => {
            try {
                const { data } = await api.get('/auth/mechanics/pending');
                setPendingMechanics(data);
            } catch (error) {
                console.error('Fetch error:', error);
                if (error.response?.status === 401 || error.response?.status === 403) {
                    message.error('Session expired or unauthorized');
                    navigate('/auth/admin');
                } else {
                    message.error('Failed to load pending mechanics');
                }
            }
            setLoading(false);
        };

        fetchPending();
    }, [api, user, navigate]);

    const handleVerify = async (id) => {
        try {
            await api.put(`/auth/mechanics/${id}/verify`);
            message.success('Partner Verified Successfully!');
            setPendingMechanics(prev => prev.filter(m => m._id !== id));
        } catch (error) {
            message.error('Verification failed');
        }
    };

    const handleReject = async (id) => {
        try {
            await api.delete(`/auth/mechanics/${id}`);
            message.success('Application Rejected');
            setPendingMechanics(prev => prev.filter(m => m._id !== id));
        } catch (error) {
            message.error('Rejection failed');
        }
    };

    const columns = [
        {
            title: 'Partner Details',
            key: 'details',
            render: (record) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShopOutlined style={{ color: '#3b82f6', fontSize: '20px' }} />
                    </div>
                    <div>
                        <Text style={{ display: 'block', color: '#fff', fontWeight: 600 }}>{record.shopName || 'N/A'}</Text>
                        <Text style={{ color: '#94a3b8', fontSize: '13px' }}>{record.firstName} {record.lastName}</Text>
                    </div>
                </div>
            )
        },
        {
            title: 'Service Area',
            dataIndex: 'shopArea',
            key: 'area',
            render: (area) => (
                <span style={{ color: '#e2e8f0' }}><EnvironmentOutlined style={{ color: '#3b82f6', marginRight: '8px' }} />{area || 'Bangalore'}</span>
            )
        },
        {
            title: 'Contact',
            key: 'contact',
            render: (record) => (
                <div>
                    <Text style={{ display: 'block', color: '#fff' }}>{record.email}</Text>
                    <Text style={{ color: '#94a3b8' }}>{record.phoneNumber}</Text>
                </div>
            )
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (record) => (
                <div style={{ display: 'flex', gap: '12px' }}>
                    <Button 
                        type="primary" 
                        icon={<CheckCircleOutlined />} 
                        onClick={() => handleVerify(record._id)}
                        style={{ background: '#10b981', borderColor: '#10b981', borderRadius: '8px' }}
                    >
                        Approve
                    </Button>
                    <Button 
                        danger 
                        ghost 
                        icon={<CloseCircleOutlined />}
                        style={{ borderRadius: '8px' }}
                        onClick={() => handleReject(record._id)}
                    >
                        Reject
                    </Button>
                </div>
            )
        }
    ];

    if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}><Spin size="large" /></div>;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <div>
                        <Title level={2} style={{ color: '#fff', margin: 0 }}>Partners Management</Title>
                        <Text style={{ color: '#94a3b8' }}>Review and verify your service network</Text>
                    </div>
                    <Badge count={pendingMechanics.length} offset={[10, 0]} style={{ background: '#3b82f6' }}>
                        <Button type="primary" shape="round" size="large" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid #3b82f6', color: '#3b82f6' }}>
                            <SafetyCertificateOutlined /> Pending Verification
                        </Button>
                    </Badge>
                </div>

                <Card style={{ background: 'rgba(30,41,59,0.3)', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden' }}>
                    <Table 
                        dataSource={pendingMechanics} 
                        columns={columns} 
                        rowKey="_id"
                        pagination={{ pageSize: 8 }}
                        locale={{ emptyText: <div style={{ padding: '60px', color: '#64748b' }}>No pending verification requests</div> }}
                        style={{ background: 'transparent' }}
                    />
                </Card>

                <div style={{ marginTop: '48px' }}>
                     <Title level={4} style={{ color: '#fff', marginBottom: '24px' }}>Platform Stats</Title>
                     <Row gutter={24}>
                         <Col xs={24} sm={8}>
                             <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
                                 <Text style={{ display: 'block', color: '#94a3b8', marginBottom: '8px', fontSize: '15px' }}>Total Mechanics</Text>
                                 <Title level={2} style={{ color: '#fff', margin: 0 }}>42</Title>
                             </div>
                         </Col>
                         <Col xs={24} sm={8}>
                             <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
                                 <Text style={{ display: 'block', color: '#94a3b8', marginBottom: '8px', fontSize: '15px' }}>Active Orders</Text>
                                 <Title level={2} style={{ color: '#10b981', margin: 0 }}>18</Title>
                             </div>
                         </Col>
                         <Col xs={24} sm={8}>
                             <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
                                 <Text style={{ display: 'block', color: '#94a3b8', marginBottom: '8px', fontSize: '15px' }}>Service Revenue</Text>
                                 <Title level={2} style={{ color: '#3b82f6', margin: 0 }}>₹1.2L</Title>
                             </div>
                         </Col>
                     </Row>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminDashboard;
