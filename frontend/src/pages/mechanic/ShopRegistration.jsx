import React, { useState } from 'react';
import { Typography, Form, Input, Select, Button, message, Steps } from 'antd';
import { ShopOutlined, EnvironmentOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const ShopRegistration = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onFinish = (values) => {
        setLoading(true);
        // Mock save details
        setTimeout(() => {
            setLoading(false);
            message.success('Shop details submitted for Admin Verification!');
            navigate('/mechanic/dashboard'); // Realistically we go to dashboard but it says "pending verification"
        }, 1500);
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px', background: 'var(--bg-gradient)' }}>
             <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '40px' }}>
                <Title level={2} style={{ color: '#fff', margin: 0 }}>Register Your Shop</Title>
                <Text style={{ color: '#94a3b8' }}>Complete your profile to get listed on the platform.</Text>
             </motion.div>

             <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ width: '100%', maxWidth: '600px' }}>
                 <div className="glass-panel" style={{ padding: '40px' }}>
                     <Form layout="vertical" onFinish={onFinish}>
                         <Form.Item name="shopName" label={<span style={{color: '#94a3b8'}}>Shop Name</span>} rules={[{required: true}]}>
                             <Input size="large" prefix={<ShopOutlined />} placeholder="Joe's Auto Repair" style={{ background: 'rgba(15,23,42,0.5)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                         </Form.Item>
                         
                         <Form.Item name="address" label={<span style={{color: '#94a3b8'}}>Full Address</span>} rules={[{required: true}]}>
                             <TextArea rows={3} placeholder="123 Mechanic Lane, Auto City" style={{ background: 'rgba(15,23,42,0.5)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                         </Form.Item>

                         <Row gutter={16}>
                             <Col span={12}>
                                 <Form.Item name="experience" label={<span style={{color: '#94a3b8'}}>Years of Experience</span>} rules={[{required: true}]}>
                                     <Input type="number" size="large" min={0} style={{ background: 'rgba(15,23,42,0.5)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                                 </Form.Item>
                             </Col>
                             <Col span={12}>
                                 <Form.Item name="services" label={<span style={{color: '#94a3b8'}}>Primary Services</span>} rules={[{required: true}]}>
                                     <Select mode="multiple" size="large" placeholder="Select" style={{ width: '100%' }}>
                                         <Option value="battery">Battery</Option>
                                         <Option value="tires">Tires</Option>
                                         <Option value="engine">Engine</Option>
                                         <Option value="tow">Towing</Option>
                                     </Select>
                                 </Form.Item>
                             </Col>
                         </Row>

                         <Form.Item name="license" label={<span style={{color: '#94a3b8'}}>Business License / VAT Number</span>} rules={[{required: true}]}>
                             <Input size="large" placeholder="LIC-XXXXX-XXXX" style={{ background: 'rgba(15,23,42,0.5)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                         </Form.Item>

                         <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                             <Text style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                 <CheckCircleOutlined /> Admin will verify your details within 24 hours.
                             </Text>
                         </div>

                         <Button type="primary" htmlType="submit" size="large" block loading={loading} style={{ background: 'var(--primary-color)', height: '48px', fontSize: '16px' }}>
                             Submit for Verification
                         </Button>
                     </Form>
                 </div>
             </motion.div>
        </div>
    );
};

export default ShopRegistration;
