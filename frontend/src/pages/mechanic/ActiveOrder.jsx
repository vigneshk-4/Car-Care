import React, { useState } from 'react';
import { Typography, Button, Steps, Divider, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CarOutlined, PhoneOutlined, MessageOutlined, ArrowLeftOutlined, UserOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { io } from 'socket.io-client';
import { AuthContext } from '../../context/AuthContext';

const { Title, Text } = Typography;

const socket = io('http://localhost:5001');

const ActiveOrder = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { api } = React.useContext(AuthContext);
    const [currentStep, setCurrentStep] = useState(0);
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const fetchBooking = async () => {
            try {
                const { data } = await api.get(`/bookings/${id}`);
                setBooking(data);
                
                // Map status to step index
                const statusMap = {
                    'Pending': 0,
                    'Mechanic Assigned': 0,
                    'On the Way': 1,
                    'Reached Location': 2,
                    'Service in Progress': 3,
                    'Completed': 4
                };
                setCurrentStep(statusMap[data.status] || 0);
            } catch (error) {
                message.error('Failed to load order details');
            }
            setLoading(false);
        };
        fetchBooking();

        socket.emit('joinBooking', id);

        return () => {
            // cleanup if needed
        };
    }, [id, api]);

    const handleNextPhase = async () => {
        const nextStatus = [
            'Mechanic Assigned',
            'On the Way',
            'Reached Location',
            'Service in Progress',
            'Completed'
        ];
        
        if (currentStep < 4) {
            const statusStr = nextStatus[currentStep + 1];
            try {
                await api.put(`/bookings/${id}/status`, { status: statusStr });
                socket.emit('statusUpdate', { bookingId: id, status: statusStr });
                setCurrentStep(currentStep + 1);
                message.success(`Status updated: ${statusStr}`);
                
                if (statusStr === 'Completed') {
                    navigate('/mechanic/dashboard');
                }
            } catch (error) {
                message.error('Failed to update status');
            }
        }
    };

    const steps = [
        { title: 'Accepted', description: 'Assigned to you' },
        { title: 'On the Way', description: 'Driving to customer' },
        { title: 'Reached', description: 'At location' },
        { title: 'In Progress', description: 'Fixing vehicle' },
        { title: 'Complete', description: 'Job done' }
    ];

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', cursor: 'pointer' }} onClick={() => navigate(-1)}>
                 <ArrowLeftOutlined style={{ color: '#fff', fontSize: '18px', marginRight: '12px' }} />
                 <Title level={4} style={{ color: '#fff', margin: 0 }}>Job #{id}</Title>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Embedded Map Mock */}
                <div className="glass-panel" style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: 0 }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'url(https://i.stack.imgur.com/HILmr.png) center/cover', opacity: 0.4 }} />
                    <div style={{ zIndex: 1, position: 'absolute', bottom: 20, right: 20 }}>
                        <Button type="primary" shape="circle" icon={<PhoneOutlined />} size="large" style={{ marginRight: '12px' }} />
                        <Button type="primary" shape="circle" icon={<MessageOutlined />} size="large" style={{ background: '#10b981', borderColor: '#10b981' }} />
                    </div>
                </div>

                {/* Details Card */}
                <div className="glass-panel" style={{ padding: '24px' }}>
                    <Title level={5} style={{ color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Customer Details</Title>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                        <div>
                            <Text style={{ color: '#fff', fontSize: '18px', fontWeight: 600, display: 'block' }}>
                                {booking?.userId?.firstName} {booking?.userId?.lastName}
                            </Text>
                            <Text style={{ color: '#94a3b8' }}>{booking?.userId?.phoneNumber}</Text>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <Text style={{ color: '#fff', fontSize: '16px', display: 'block' }}>
                                {booking?.vehicleId?.make} {booking?.vehicleId?.model}
                            </Text>
                            <Text style={{ color: '#94a3b8', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                                {booking?.vehicleId?.plateNumber}
                            </Text>
                        </div>
                    </div>
                    
                    <Divider style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                    
                    <Title level={5} style={{ color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px' }}>Service Status</Title>
                    <Steps
                        current={currentStep}
                        items={steps.map(s => ({ title: <span style={{color:'#fff'}}>{s.title}</span>, description: <span style={{color:'#94a3b8'}}>{s.description}</span> }))}
                        direction="horizontal"
                        progressDot
                    />
                    
                    <div style={{ marginTop: '40px' }}>
                        <Button 
                            type="primary" 
                            size="large" 
                            block 
                            style={{ height: '54px', fontSize: '18px', background: currentStep === 4 ? '#10b981' : 'var(--primary-color)' }}
                            onClick={handleNextPhase}
                        >
                            {currentStep === 0 ? 'Start Driving' : 
                             currentStep === 1 ? 'Mark as Reached' : 
                             currentStep === 2 ? 'Start Service' : 
                             currentStep === 3 ? 'Complete Job' : 'Finish'}
                        </Button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ActiveOrder;
