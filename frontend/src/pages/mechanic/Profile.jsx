import React, { useState } from 'react';
import { Typography, Row, Col, Input, Switch, Button, Avatar } from 'antd';
import { ArrowLeftOutlined, ToolOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const MechanicProfile = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ maxWidth: '600px', margin: '0 auto', paddingBottom: '40px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', marginBottom: '40px' }}>
        <ArrowLeftOutlined 
          onClick={() => navigate(-1)} 
          style={{ position: 'absolute', left: 0, fontSize: '20px', color: '#fff', cursor: 'pointer' }} 
        />
        <Title level={5} style={{ color: '#fff', margin: 0, letterSpacing: '1px' }}>MY PROFILE</Title>
      </div>

      {/* Avatar Section */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ 
            width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 16px', 
            background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '6px solid #fff'
        }}>
           <ToolOutlined style={{ fontSize: '64px', color: '#ef4444' }} />
        </div>
        <Title level={3} style={{ color: '#fff', margin: 0 }}>Mike Mechanic</Title>
        <Text style={{ color: '#10b981' }}>Account Verified ✓</Text>
      </div>

      {/* Form Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Name Row */}
        <Row gutter={16}>
          <Col span={12}>
            <div className="glass-panel" style={{ padding: '4px' }}>
              <Input 
                 defaultValue="Mike" 
                 variant="borderless" 
                 style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
              />
            </div>
          </Col>
          <Col span={12}>
            <div className="glass-panel" style={{ padding: '4px' }}>
              <Input 
                 defaultValue="Mechanic" 
                 variant="borderless" 
                 style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
              />
            </div>
          </Col>
        </Row>

        {/* Phone Row */}
        <Row gutter={16}>
             <Col span={24}>
                 <div className="glass-panel" style={{ padding: '4px' }}>
                    <Input defaultValue="+1 987 654 3210" disabled variant="borderless" style={{ color: '#94a3b8', fontSize: '16px', padding: '12px 16px' }} />
                 </div>
             </Col>
        </Row>

        <div className="glass-panel" style={{ padding: '4px' }}>
            <Input 
               defaultValue="Elite Motors" 
               variant="borderless" 
               style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
            />
        </div>

        {/* Notifications */}
        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
           <Text style={{ color: '#fff', fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>NOTIFICATIONS</Text>
           <Switch checked={notifications} onChange={setNotifications} style={{ background: notifications ? '#fff' : '#475569' }} />
        </div>

        {/* Dark Mode Details */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <Text style={{ color: '#fff', fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>DARK MODE</Text>
           <Text style={{ color: '#e2e8f0', fontSize: '14px' }}>Use device settings</Text>
        </div>
      </div>
    </motion.div>
  );
};

export default MechanicProfile;
