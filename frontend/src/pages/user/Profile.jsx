import React, { useState, useContext } from 'react';
import { Typography, Row, Col, Input, Switch, Avatar, message, Modal } from 'antd';
import { ArrowLeftOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';

const { Title, Text } = Typography;

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [notifications, setNotifications] = useState(true);

  if (!user) return null;

  const handleDeleteAccount = () => {
    Modal.confirm({
      title: 'Delete Account?',
      content: 'Are you sure you want to delete your account? This action is permanent and cannot be undone.',
      okText: 'Yes, Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        try {
          await api.delete('/auth/profile');
          message.success('Account deleted successfully');
          logout();
          navigate('/');
        } catch (error) {
          message.error('Failed to delete account');
        }
      },
    });
  };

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
            background: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '6px solid #1e293b'
        }}>
           <UserOutlined style={{ fontSize: '64px', color: '#fff' }} />
        </div>
        <Title level={3} style={{ color: '#fff', margin: 0 }}>{user?.firstName} {user?.lastName}</Title>
        {user?.role === 'mechanic' && <Text style={{ color: 'var(--accent-color)', display: 'block', marginTop: '4px' }}>Mechanic Partner</Text>}
      </div>

      {/* Form Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Name Row */}
        <Row gutter={16}>
          <Col span={12}>
            <div className="glass-panel" style={{ padding: '4px' }}>
              <Input 
                 value={user?.firstName} 
                 readOnly
                 variant="borderless" 
                 style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
              />
            </div>
          </Col>
          <Col span={12}>
            <div className="glass-panel" style={{ padding: '4px' }}>
              <Input 
                 value={user?.lastName} 
                 readOnly
                 variant="borderless" 
                 style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
              />
            </div>
          </Col>
        </Row>

        {/* Phone Row */}
        <div className="glass-panel" style={{ padding: '4px' }}>
            <Input 
               value={user?.phoneNumber} 
               readOnly
               variant="borderless" 
               style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
            />
        </div>

        {/* Email */}
        {user?.email && (
            <div className="glass-panel" style={{ padding: '4px' }}>
                <Input 
                   value={user?.email} 
                   readOnly
                   variant="borderless" 
                   style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
                />
            </div>
        )}

        {/* Shop details for mechanics */}
        {user?.role === 'mechanic' && (
             <div className="glass-panel" style={{ padding: '4px' }}>
                <Input 
                   value={`${user?.shopName} - ${user?.shopArea}`} 
                   readOnly
                   variant="borderless" 
                   style={{ color: '#fff', fontSize: '16px', padding: '12px 16px' }} 
                />
            </div>
        )}

        {/* Notifications */}
        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
           <Text style={{ color: '#fff', fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>NOTIFICATIONS</Text>
           <Switch checked={notifications} onChange={setNotifications} style={{ background: notifications ? '#3b82f6' : '#475569' }} />
        </div>

        {/* Dark Mode Details */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <Text style={{ color: '#fff', fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>DARK MODE</Text>
           <Text style={{ color: '#e2e8f0', fontSize: '14px' }}>Use device settings</Text>
        </div>

        {/* Delete Account */}
        <div className="glass-panel" onClick={handleDeleteAccount} style={{ padding: '20px', cursor: 'pointer', border: '1px solid rgba(239,68,68,0.3)' }}>
           <Text style={{ color: '#ef4444', fontSize: '14px', fontWeight: 500, letterSpacing: '0.5px' }}>DELETE ACCOUNT</Text>
        </div>

      </div>

    </motion.div>
  );
};

export default Profile;
