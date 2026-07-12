import React, { useEffect, useState, useContext } from 'react';
import { Card, Typography, Button, Spin, message, Row, Col, Divider } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { CarOutlined, ToolOutlined, DollarOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const BookingSummary = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { api } = useContext(AuthContext);

    const [vehicle, setVehicle] = useState(null);
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);

    useEffect(() => {
        if (!state || !state.serviceId || !state.vehicleId) {
            navigate('/');
            return;
        }

        const fetchData = async () => {
            try {
                // Fetch specific vehicle and service instead of full arrays for accuracy
                const [vehRes, servRes] = await Promise.all([
                    api.get(`/vehicles`),
                    api.get(`/services`)
                ]);
                
                // Find the selected items from the lists
                const v = vehRes.data.find(v => v._id === state.vehicleId);
                const s = servRes.data.find(s => s._id === state.serviceId);
                
                if (!s) {
                    message.error('Service details not found. Please re-select.');
                    navigate('/');
                    return;
                }

                setVehicle(v);
                setService(s);
            } catch (error) {
                console.error("Summary load error:", error);
                message.error('Failed to load summary data');
            }
            setLoading(false);
        };
        fetchData();
    }, [state, api, navigate]);

    const handleConfirm = async () => {
        setBookingLoading(true);
        try {
            // Mock a user location for now
            const mockLocation = { 
                lat: 12.9716, 
                lng: 77.5946, 
                address: 'Bangalore, India (HSR Layout)' 
            };

            const response = await api.post('/bookings', {
                serviceId: service._id,
                vehicleId: vehicle?._id,
                answers: state.answers || [],
                userLocation: mockLocation,
                totalPrice: service.basePrice || 0
            });

            message.success('Booking Confirmed! Finding mechanic...');
            navigate(`/user/tracking/${response.data._id}`);
        } catch (error) {
            console.error("Booking Confirm error:", error);
            message.error(error.response?.data?.message || 'Failed to confirm booking');
            setBookingLoading(false);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}><Spin size="large" /></div>;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <Button type="link" onClick={() => navigate(-1)} style={{ padding: 0, marginBottom: '20px', color: '#94a3b8' }}>&larr; Back to Diagnostics</Button>
                <Title level={2} style={{ color: '#fff', marginBottom: '32px' }}>Confirm your order</Title>

                <Card className="glass-panel" style={{ background: 'rgba(30,41,59,0.3)', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                    <Row gutter={[32, 24]}>
                        <Col xs={24} md={14}>
                            <div style={{ display: 'flex', gap: '20px', marginBottom: '32px' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '14px', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <ToolOutlined style={{ fontSize: '32px', color: '#3b82f6' }} />
                                </div>
                                <div>
                                    <Title level={4} style={{ color: '#fff', margin: '0 0 4px 0' }}>{service?.name}</Title>
                                    <Text style={{ color: '#94a3b8' }}>{service?.description}</Text>
                                </div>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '20px', marginBottom: '32px' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '14px', background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <CarOutlined style={{ fontSize: '32px', color: '#f59e0b' }} />
                                </div>
                                <div>
                                    <Title level={4} style={{ color: '#fff', margin: '0 0 4px 0' }}>{vehicle?.make} {vehicle?.model}</Title>
                                    <Text style={{ color: '#94a3b8' }}>{vehicle?.plateNumber} • {vehicle?.color}</Text>
                                </div>
                            </div>

                            <div style={{ border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px', background: 'rgba(0,0,0,0.2)' }}>
                                <Title level={5} style={{ color: '#94a3b8', fontSize: '13px', textTransform: 'uppercase', marginBottom: '12px' }}>Pickup Location</Title>
                                <Text style={{ color: '#fff' }}><EnvironmentOutlined style={{ color: '#ef4444' }} /> Bangalore, India (Current Location)</Text>
                            </div>
                        </Col>
                        
                        <Col xs={24} md={10}>
                            <div style={{ background: '#0f172a', padding: '24px', borderRadius: '16px', border: '1px solid rgba(59,130,246,0.3)', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                 <Title level={5} style={{ color: '#94a3b8', marginBottom: '16px' }}>Estimated Total Cost</Title>
                                 <Row justify="space-between" align="middle" style={{ marginBottom: '16px' }}>
                                     <Text style={{ color: '#fff' }}>Base Service Fee</Text>
                                     <Text style={{ color: '#fff' }}>₹{service?.basePrice || 0}</Text>
                                 </Row>
                                 <Row justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
                                     <Text style={{ color: '#fff' }}>Convenience Fee</Text>
                                     <Text style={{ color: '#10b981' }}>Free</Text>
                                 </Row>
                                 <Divider style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '0 0 16px 0' }} />
                                 <Row justify="space-between" align="middle">
                                     <Title level={3} style={{ color: '#fff', margin: 0 }}>Total</Title>
                                     <Title level={3} style={{ color: '#3b82f6', margin: 0 }}>₹{service?.basePrice || 0}</Title>
                                 </Row>
                            </div>
                        </Col>
                    </Row>
                    
                    <Divider style={{ borderColor: 'rgba(255,255,255,0.05)', margin: '32px 0' }} />
                    
                    <Button 
                        type="primary" 
                        size="large" 
                        block 
                        loading={bookingLoading}
                        onClick={handleConfirm}
                        style={{ height: '64px', fontSize: '19px', fontWeight: 'bold', background: 'linear-gradient(90deg, #2563eb, #3b82f6)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 15px rgba(59,130,246,0.3)' }}
                    >
                        Place Order Now
                    </Button>
                    <Text style={{ color: '#64748b', display: 'block', textAlign: 'center', marginTop: '16px', fontSize: '13px' }}>
                        By placing an order, you agree to our Terms of Service.
                    </Text>
                </Card>
            </motion.div>
        </div>
    );
};

export default BookingSummary;
