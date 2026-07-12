import React, { useEffect, useState, useContext } from 'react';
import { Card, Typography, Button, Spin, message, Result } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { SolutionOutlined, CreditCardOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const AfterService = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const { api } = useContext(AuthContext);

    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paymentProcessing, setPaymentProcessing] = useState(false);
    const [isPaid, setIsPaid] = useState(false);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const { data } = await api.get(`/bookings/${bookingId}`);
                setBooking(data);
                if (data.paymentStatus === 'Paid') setIsPaid(true);
            } catch (error) {
                message.error('Failed to load booking details');
            }
            setLoading(false);
        };
        fetchBooking();
    }, [bookingId, api]);

    const handlePayment = () => {
        setPaymentProcessing(true);
        // Mocking Razorpay behavior
        setTimeout(() => {
            message.success('Payment Successful (Mock Razorpay)');
            setIsPaid(true);
            setPaymentProcessing(false);
        }, 1500);
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}><Spin size="large" /></div>;

    if (isPaid) {
        return (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <Card className="glass-panel" style={{ background: 'transparent', borderColor: '#333', textAlign: 'center', padding: '40px 0' }}>
                     <Result
                        status="success"
                        title={<span style={{ color: '#fff' }}>Payment Successful!</span>}
                        subTitle={<span style={{ color: '#aaa' }}>Your service invoice has been sent to your email. Thank you for using Fix My Car.</span>}
                        extra={[
                            <Button type="primary" key="home" onClick={() => navigate('/')}>
                                Back to Dashboard
                            </Button>
                        ]}
                     />
                </Card>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Title level={3} style={{ color: '#fff', textAlign: 'center', marginBottom: '40px' }}>Service Completed</Title>
            
            <Card className="glass-panel" style={{ background: 'transparent', borderColor: '#333', maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <SolutionOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
                    <Title level={4} style={{ color: '#fff', margin: 0 }}>Invoice</Title>
                    <Text style={{ color: '#888' }}>Booking ID: {bookingId}</Text>
                </div>
                
                <div style={{ background: '#111', padding: '20px', borderRadius: '8px', border: '1px solid #222', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <Text style={{ color: '#ccc' }}>Service ({booking?.serviceId?.name})</Text>
                        <Text style={{ color: '#fff' }}>${booking?.totalPrice}</Text>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <Text style={{ color: '#ccc' }}>Taxes & Fees</Text>
                        <Text style={{ color: '#fff' }}>$10</Text>
                    </div>
                    <div style={{ borderTop: '1px solid #333', margin: '12px 0' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Title level={5} style={{ color: '#fff', margin: 0 }}>Total Amount</Title>
                        <Title level={4} style={{ color: '#1890ff', margin: 0 }}>${(booking?.totalPrice || 0) + 10}</Title>
                    </div>
                </div>

                <Button 
                    type="primary" 
                    size="large" 
                    block 
                    icon={<CreditCardOutlined />} 
                    loading={paymentProcessing}
                    onClick={handlePayment}
                    style={{ height: '54px', fontSize: '18px', fontWeight: 'bold' }}
                >
                    Pay via Razorpay
                </Button>
            </Card>
        </motion.div>
    );
};

export default AfterService;
