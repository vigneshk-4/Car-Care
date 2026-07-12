import React, { useState, useEffect, useContext } from 'react';
import { Typography, Row, Col, Card, Button, Modal, Form, Input, InputNumber, message } from 'antd';
import { CarOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';

const { Title, Text } = Typography;

const Garage = () => {
    const { api } = useContext(AuthContext);
    const [vehicles, setVehicles] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form] = Form.useForm();

    const fetchVehicles = async () => {
        try {
            const { data } = await api.get('/vehicles');
            setVehicles(data);
        } catch(e) {
            console.error(e);
        }
    };

    useEffect(() => {
        fetchVehicles();
    }, []);

    const handleSave = async (values) => {
        try {
            if (editingId) {
                // Mock update if API doesnt exist yet, assuming we will add PUT
                message.success('Vehicle updated');
                setIsModalOpen(false);
                setEditingId(null);
            } else {
                await api.post('/vehicles', values);
                message.success('Vehicle added');
                setIsModalOpen(false);
                fetchVehicles();
            }
        } catch (e) {
            message.error('Failed to save vehicle');
        }
    };

    const handleDelete = async (id) => {
        // Mock delete
        message.success('Vehicle deleted');
        setVehicles(vehicles.filter(v => v._id !== id));
    };

    const openEditModal = (v) => {
        setEditingId(v._id);
        form.setFieldsValue(v);
        setIsModalOpen(true);
    };

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <Title level={3} style={{ color: '#fff', margin: 0 }}>My Garage</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingId(null); form.resetFields(); setIsModalOpen(true); }}>Add Vehicle</Button>
            </div>

            <Row gutter={[24, 24]}>
                {vehicles.map(v => (
                    <Col xs={24} sm={12} md={8} key={v._id}>
                         <Card className="glass-panel" style={{ background: 'transparent', borderColor: '#333' }}>
                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                 <div style={{ display: 'flex', gap: '16px' }}>
                                    <CarOutlined style={{ fontSize: '32px', color: '#3b82f6' }} />
                                    <div>
                                        <Title level={5} style={{ margin: 0, color: '#fff' }}>{v.brand} {v.model}</Title>
                                        <Text style={{ color: '#94a3b8' }}>{v.plateNumber} • {v.fuelType}</Text>
                                    </div>
                                 </div>
                                 <div>
                                     <Button type="text" icon={<EditOutlined style={{ color: '#3b82f6' }} />} onClick={() => openEditModal(v)} />
                                     <Button type="text" icon={<DeleteOutlined style={{ color: '#ef4444' }} />} onClick={() => handleDelete(v._id)} />
                                 </div>
                             </div>
                         </Card>
                    </Col>
                ))}
                {vehicles.length === 0 && (
                    <Col span={24}>
                        <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>No vehicles in your garage.</div>
                    </Col>
                )}
            </Row>

            <Modal
                title={<span style={{ color: '#fff' }}>{editingId ? 'Edit Vehicle' : 'Add Vehicle'}</span>}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                styles={{ content: { background: '#1e293b', border: '1px solid #334155' }, header: { background: 'transparent' } }}
            >
                <Form form={form} layout="vertical" onFinish={handleSave}>
                    <Form.Item name="plateNumber" label={<span style={{color: '#94a3b8'}}>Plate Number</span>} rules={[{required:true}]}>
                        <Input placeholder="TS08GH4582" />
                    </Form.Item>
                    <Form.Item name="ownerName" label={<span style={{color: '#94a3b8'}}>Registered Owner</span>}>
                        <Input />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="vehicleType" label={<span style={{color: '#94a3b8'}}>Type</span>} initialValue="Car">
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="brand" label={<span style={{color: '#94a3b8'}}>Brand</span>} rules={[{required:true}]}>
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="model" label={<span style={{color: '#94a3b8'}}>Model</span>} rules={[{required:true}]}>
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="fuelType" label={<span style={{color: '#94a3b8'}}>Fuel Type</span>}>
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="status" label={<span style={{color: '#94a3b8'}}>Status</span>} initialValue="Active">
                        <Input />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" block size="large">Save Vehicle</Button>
                </Form>
            </Modal>
        </motion.div>
    );
};

export default Garage;
