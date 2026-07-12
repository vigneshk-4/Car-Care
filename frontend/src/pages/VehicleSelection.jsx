import React, { useEffect, useState, useContext } from 'react';
import { Card, Typography, Button, Form, Input, Row, Col, message, DatePicker } from 'antd';
import dayjs from 'dayjs';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { CarOutlined, PlusOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const VehicleSelection = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { api } = useContext(AuthContext);
  
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form] = Form.useForm();
  const [plateNumber, setPlateNumber] = useState('');
  const [fetchingPlate, setFetchingPlate] = useState(false);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/vehicles');
      setVehicles(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleLookup = async () => {
    if (!plateNumber) return message.warning('Please enter a plate number');
    setFetchingPlate(true);
    try {
      const { data } = await api.get(`/vehicles/lookup/${plateNumber}`);
      message.success('Vehicle details found!');
      // Auto-fill the form
      form.setFieldsValue({
        plateNumber: data.plateNumber,
        ownerName: data.ownerName,
        vehicleType: data.vehicleType,
        brand: data.brand,
        model: data.model,
        fuelType: data.fuelType,
        registrationDate: data.registrationDate ? dayjs(data.registrationDate) : null,
        insuranceValidTill: data.insuranceValidTill ? dayjs(data.insuranceValidTill) : null,
        status: data.status
      });
      setShowAdd(true);
    } catch (error) {
      if (error.response?.status === 404) {
        message.info(error.response.data.message);
        form.setFieldsValue({ plateNumber });
        setShowAdd(true);
      } else {
        message.error('Error fetching vehicle details');
      }
    }
    setFetchingPlate(false);
  };

  const handleAddVehicle = async (values) => {
    try {
      await api.post('/vehicles', values);
      message.success('Vehicle added successfully');
      setShowAdd(false);
      setPlateNumber('');
      form.resetFields();
      fetchVehicles();
    } catch (error) {
      console.error(error);
      message.error(error.response?.data?.message || 'Failed to add vehicle');
    }
  };

  const selectVehicle = (vehicleId) => {
    navigate(`/user/questions/${serviceId}/${vehicleId}`);
  };

  return (
    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
      <Button type="link" onClick={() => navigate(-1)} style={{ padding: 0, marginBottom: '20px' }}>&larr; Back</Button>
      <Title level={3} style={{ color: '#fff' }}>Select Your Vehicle</Title>
      
      {!showAdd ? (
        <>
          <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
            {vehicles.map(v => (
              <Col xs={24} sm={12} md={8} key={v._id}>
                 <Card 
                  hoverable 
                  className="glass-panel"
                  style={{ background: 'transparent', borderColor: '#333' }}
                  onClick={() => selectVehicle(v._id)}
                 >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <CarOutlined style={{ fontSize: '32px', color: '#1890ff' }} />
                      <div>
                        <Title level={5} style={{ margin: 0, color: '#fff' }}>{v.brand} {v.model}</Title>
                        <Text style={{ color: '#888' }}>{v.plateNumber} • {v.fuelType}</Text>
                      </div>
                    </div>
                 </Card>
              </Col>
            ))}
            <Col xs={24} sm={12} md={8}>
              <Card 
                className="glass-panel"
                style={{ background: 'rgba(24, 144, 255, 0.05)', borderColor: '#333' }}
              >
                <Title level={5} style={{ color: '#fff', marginBottom: '16px' }}>Add New Vehicle</Title>
                <Input 
                   placeholder="Enter Plate (e.g. TS08GH4582)" 
                   value={plateNumber} 
                   onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                   style={{ marginBottom: '12px', background: 'rgba(0,0,0,0.2)', color: '#fff', borderColor: '#444' }}
                />
                <Button 
                   type="primary" 
                   block 
                   icon={<PlusOutlined />} 
                   onClick={handleLookup}
                   loading={fetchingPlate}
                >
                  Lookup Plate
                </Button>
              </Card>
            </Col>
          </Row>
        </>
      ) : (
        <Card className="glass-panel" style={{ background: 'transparent', borderColor: '#333', maxWidth: '600px', marginTop: '24px' }}>
          <Title level={4} style={{ color: '#fff', marginBottom: '24px' }}>New Vehicle Details</Title>
          <Form form={form} layout="vertical" onFinish={handleAddVehicle}>
            <Form.Item name="plateNumber" label={<span style={{color: '#ccc'}}>Plate Number</span>} rules={[{ required: true }]}>
              <Input placeholder="TS08GH4582" disabled />
            </Form.Item>

            <Form.Item name="ownerName" label={<span style={{color: '#ccc'}}>Registered Owner Name</span>} rules={[{ required: true }]}>
              <Input placeholder="Rahul Sharma" />
            </Form.Item>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="vehicleType" label={<span style={{color: '#ccc'}}>Vehicle Type</span>} rules={[{ required: true }]}>
                  <Input placeholder="Car, Bike, etc." />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="brand" label={<span style={{color: '#ccc'}}>Brand</span>} rules={[{ required: true }]}>
                  <Input placeholder="Maruti Suzuki, Honda, etc." />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="model" label={<span style={{color: '#ccc'}}>Model</span>} rules={[{ required: true }]}>
                  <Input placeholder="Swift, City, etc." />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="fuelType" label={<span style={{color: '#ccc'}}>Fuel Type</span>} rules={[{ required: true }]}>
                  <Input placeholder="Petrol, Diesel, EV" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="registrationDate" label={<span style={{color: '#ccc'}}>Registration Date</span>}>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="insuranceValidTill" label={<span style={{color: '#ccc'}}>Insurance Valid Till</span>}>
                  <DatePicker style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="status" label={<span style={{color: '#ccc'}}>Status</span>} initialValue="Active">
              <Input placeholder="Active, Inactive" />
            </Form.Item>

            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <Button type="primary" htmlType="submit" size="large">Save Vehicle</Button>
              <Button size="large" onClick={() => setShowAdd(false)}>Cancel</Button>
            </div>
          </Form>
        </Card>
      )}
    </motion.div>
  );
};

export default VehicleSelection;
