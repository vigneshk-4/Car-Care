import React, { useContext, useEffect, useState } from 'react';
import { Card, Typography, Row, Col, Button, Spin } from 'antd';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ThunderboltOutlined, CarOutlined, ToolOutlined,
  FireOutlined, KeyOutlined, FormatPainterOutlined, EnvironmentOutlined,
  TruckOutlined, RocketOutlined, VideoCameraOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

// Helper to map icon names to Ant Design Icons
const getIcon = (iconName) => {
  switch (iconName) {
    case 'ThunderboltOutlined': return <ThunderboltOutlined />;
    case 'CarOutlined': return <CarOutlined />;
    case 'TruckOutlined': return <TruckOutlined />;
    case 'FireOutlined': return <FireOutlined />;
    case 'ToolOutlined': return <ToolOutlined />;
    case 'KeyOutlined': return <KeyOutlined />;
    case 'FormatPainterOutlined': return <FormatPainterOutlined />;
    case 'RocketOutlined': return <RocketOutlined />;
    case 'VideoCameraOutlined': return <VideoCameraOutlined />;
    default: return <RocketOutlined />;
  }
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { api } = useContext(AuthContext);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBooking, setActiveBooking] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Real Services from DB
        const servRes = await api.get('/services');
        setServices(servRes.data);

        // Fetch Active Bookings
        const bookRes = await api.get('/bookings/mybookings');
        const active = bookRes.data.find(b => b.status !== 'Completed');
        if (active) setActiveBooking(active);
      } catch (error) {
        console.error('Data fetch error:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, [api]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}><Spin size="large" /></div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '40px' }}>
        <Title level={4} style={{ color: '#94a3b8', margin: 0, fontWeight: 400 }}>Welcome back!</Title>
        <Title level={2} style={{ color: '#fff', margin: '4px 0 0 0', fontWeight: 600 }}>How can we help you today?</Title>
      </div>

      {activeBooking && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '32px' }}>
          <Card
            className="glass-panel"
            style={{ background: 'rgba(59, 130, 246, 0.1)', borderColor: 'var(--primary-color)', cursor: 'pointer' }}
            onClick={() => navigate(`/user/tracking/${activeBooking._id}`)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ padding: '8px', background: 'var(--primary-color)', borderRadius: '8px' }}>
                  <CarOutlined style={{ color: '#fff', fontSize: '20px' }} />
                </div>
                <div>
                  <Text style={{ color: 'var(--primary-color)', fontWeight: 600, display: 'block' }}>ACTIVE REQUEST</Text>
                  <Title level={4} style={{ color: '#fff', margin: 0 }}>{activeBooking.serviceId?.name || 'Car Service'}</Title>
                  <Text style={{ color: '#94a3b8' }}>Status: {activeBooking.status}</Text>
                </div>
              </div>
              <Button type="primary">Track Live</Button>
            </div>
          </Card>
        </motion.div>
      )}

      <Row gutter={[24, 24]}>
        {services.map((service) => (
          <Col xs={12} sm={8} md={6} key={service._id}>
            <motion.div whileHover={{ y: -5, scale: 1.02 }} whileTap={{ scale: 0.95 }}>
              <div
                className="glass-panel"
                style={{ cursor: 'pointer', padding: '24px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '140px' }}
                onClick={() => navigate(`/user/vehicle/${service._id}`)}
              >
                <div style={{ fontSize: '36px', color: 'var(--primary-color)', marginBottom: '16px' }}>
                  {getIcon(service.icon)}
                </div>
                <Text style={{ fontSize: '15px', fontWeight: 500, color: '#e2e8f0' }}>{service.name}</Text>
              </div>
            </motion.div>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: '48px' }}>
        <Col xs={24} md={12}>
          <Title level={4} style={{ color: '#fff', marginBottom: '16px' }}>Nearby Garages</Title>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <Text style={{ display: 'block', color: '#fff', fontSize: '16px', fontWeight: 500 }}>Elite Motors</Text>
                <Text style={{ color: '#94a3b8', fontSize: '13px' }}><EnvironmentOutlined /> 1.2 km away</Text>
              </div>
              <Text style={{ color: '#f59e0b' }}>★ 4.8</Text>
            </div>
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <Text style={{ display: 'block', color: '#fff', fontSize: '16px', fontWeight: 500 }}>QuickFix Auto</Text>
                <Text style={{ color: '#94a3b8', fontSize: '13px' }}><EnvironmentOutlined /> 2.5 km away</Text>
              </div>
              <Text style={{ color: '#f59e0b' }}>★ 4.5</Text>
            </div>
          </div>
        </Col>

        <Col xs={24} md={12}>
          <Title level={4} style={{ color: '#fff', marginBottom: '16px' }}>Assistance Coverage</Title>
          <div className="glass-panel" style={{ height: '156px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(59,130,246,0.05)' }}>
            <div style={{ textAlign: 'center' }}>
              <EnvironmentOutlined style={{ fontSize: '32px', color: 'var(--primary-color)', marginBottom: '10px' }} />
              <Text style={{ display: 'block', color: '#94a3b8' }}>8 active mechanics near you</Text>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
