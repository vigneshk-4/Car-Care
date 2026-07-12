import React, { useEffect, useState, useContext } from 'react';
import { Typography, Row, Col, Card, Tooltip, Tag } from 'antd';
import { ScheduleOutlined, ClockCircleOutlined, ShopOutlined } from '@ant-design/icons';
import { AuthContext } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const ScheduledBookings = () => {
    const { api } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const { data } = await api.get('/bookings/mybookings');
                // Filter active
                const active = data.filter(b => b.status !== 'Completed');
                setBookings(active);
            } catch (e) {
                console.error(e);
            }
        };
        fetchBookings();
    }, [api]);

    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Title level={3} style={{ color: '#fff', marginBottom: '24px' }}>Scheduled Services</Title>
            
            <Row gutter={[24,24]}>
               {bookings.map(b => (
                   <Col xs={24} md={12} key={b._id}>
                       <div 
                         className="glass-panel" 
                         style={{ padding: '24px', cursor: 'pointer', borderLeft: '4px solid #3b82f6' }}
                         onClick={() => navigate(`/user/tracking/${b._id}`)}
                       >
                           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                               <Title level={5} style={{ color: '#fff', margin: 0 }}>{b.serviceId?.name} Service</Title>
                               <Tag color="processing">{b.status}</Tag>
                           </div>
                           <Text style={{ display: 'block', color: '#94a3b8', marginBottom: '8px' }}>
                               <ClockCircleOutlined /> Booked on {new Date(b.createdAt).toLocaleDateString()}
                           </Text>
                           <Text style={{ display: 'block', color: '#94a3b8' }}>
                               <ShopOutlined /> ETA: Awaiting assignment
                           </Text>
                           <div style={{ marginTop: '16px', color: '#3b82f6', fontSize: '13px', fontWeight: 500 }}>
                               Click to track live &rarr;
                           </div>
                       </div>
                   </Col>
               ))}
               {bookings.length === 0 && (
                   <Col span={24}>
                       <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8', border: '1px dashed #334155', borderRadius: '12px' }}>
                           <ScheduleOutlined style={{ fontSize: '48px', marginBottom: '16px', color: '#475569' }}/>
                           <br />No upcoming scheduled services.
                       </div>
                   </Col>
               )}
            </Row>
        </motion.div>
    );
};

export default ScheduledBookings;
