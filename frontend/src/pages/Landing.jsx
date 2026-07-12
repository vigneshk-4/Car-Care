import React from 'react';
import { Typography, Row, Col, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserOutlined, ToolOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title style={{ textAlign: 'center', margin: 0, fontSize: '3rem', fontWeight: 700, letterSpacing: '-1px' }}>
          Car Services <span style={{ color: 'var(--primary-color)' }}>in Minutes</span>
        </Title>
        <Text style={{ display: 'block', textAlign: 'center', fontSize: '1.2rem', color: 'var(--text-secondary)', marginTop: '16px', marginBottom: '60px' }}>
          Select your portal to continue
        </Text>
      </motion.div>

      <Row gutter={[32, 32]} justify="center" style={{ width: '100%', maxWidth: '900px' }}>
        <Col xs={24} md={12}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: 'spring', stiffness: 300 }}>
            <div 
              className="glass-panel" 
              style={{ padding: '60px 40px', textAlign: 'center', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
              onClick={() => navigate('/auth/user')}
            >
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <UserOutlined style={{ fontSize: '36px', color: 'var(--primary-color)' }} />
              </div>
              <Title level={3} style={{ margin: 0 }}>Driver / Owner</Title>
              <Text style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>Book a service, track mechanics, and manage vehicles.</Text>
            </div>
          </motion.div>
        </Col>
        
        <Col xs={24} md={12}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: 'spring', stiffness: 300 }}>
            <div 
              className="glass-panel" 
              style={{ padding: '60px 40px', textAlign: 'center', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
              onClick={() => navigate('/auth/mechanic')}
            >
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <ToolOutlined style={{ fontSize: '36px', color: 'var(--accent-color)' }} />
              </div>
              <Title level={3} style={{ margin: 0 }}>Mechanic Partner</Title>
              <Text style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>Accept jobs, navigate to clients, and track earnings.</Text>
            </div>
          </motion.div>
        </Col>
      </Row>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <Button type="link" onClick={() => navigate('/auth/admin')} style={{ color: '#94a3b8', fontSize: '13px' }}>
             Admin Login &rarr;
          </Button>
      </div>

    </div>
  );
};

export default Landing;
