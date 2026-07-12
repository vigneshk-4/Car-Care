import React, { useEffect, useState, useContext } from 'react';
import { Card, Typography, Button, Form, Radio, Input, Spin, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const DynamicQuestions = () => {
  const { serviceId, vehicleId } = useParams();
  const navigate = useNavigate();
  const { api } = useContext(AuthContext);
  
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        // Fetch specific questions for the selected service
        const { data } = await api.get(`/services/${serviceId}/questions`);
        setQuestions(data);
        
        // If it's a completely empty list, we'll suggest proceeding
        if (data.length === 0) {
            console.log("No questions found for service:", serviceId);
        }
      } catch (error) {
        console.error("Fetch questions error:", error);
        message.warning('No specialized questions for this service. Proceeding...');
      }
      setLoading(false);
    };
    if (serviceId) fetchQuestions();
  }, [serviceId, api]);

  const onFinish = (values) => {
    // Format answers: [{ questionId, answer }]
    const answers = Object.keys(values).map(key => ({
      questionId: key,
      answer: values[key]
    }));
    navigate('/user/summary', { state: { serviceId, vehicleId, answers } });
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '100px' }}><Spin size="large" /></div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
        <Button type="link" onClick={() => navigate(-1)} style={{ padding: 0, marginBottom: '20px', color: '#94a3b8' }}>&larr; Back to Vehicles</Button>
        <Title level={3} style={{ color: '#fff', marginBottom: '8px' }}>Diagnostic Questions</Title>
        <Text style={{ color: '#94a3b8', display: 'block', marginBottom: '32px' }}>Please provide some details for the mechanic.</Text>
        
        <Card className="glass-panel" style={{ background: 'rgba(30,41,59,0.5)', borderColor: 'rgba(255,255,255,0.1)' }}>
          {questions.length === 0 ? (
            <div style={{ textAlign: 'center', margin: '40px 0' }}>
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>📋</div>
              <Title level={4} style={{ color: '#fff' }}>All set!</Title>
              <Text style={{ color: '#94a3b8', display: 'block', marginBottom: '24px' }}>No additional questions for this service.</Text>
              <Button type="primary" size="large" onClick={() => onFinish({})} block style={{ height: '48px' }}>
                Continue to Summary
              </Button>
            </div>
          ) : (
            <Form layout="vertical" onFinish={onFinish}>
              {questions.map((q) => (
                <Form.Item 
                  key={q._id} 
                  name={q._id} 
                  label={<span style={{color: '#e2e8f0', fontSize: '15px'}}>{q.text}</span>} 
                  rules={[{ required: true, message: 'This is required for diagnostics' }]}
                >
                  {q.type === 'boolean' ? (
                    <Radio.Group style={{ width: '100%' }} buttonStyle="solid">
                       <div style={{ display: 'flex', gap: '12px' }}>
                         <Radio.Button value="yes" style={{ flex: 1, textAlign: 'center', borderRadius: '8px' }}>Yes</Radio.Button>
                         <Radio.Button value="no" style={{ flex: 1, textAlign: 'center', borderRadius: '8px' }}>No</Radio.Button>
                       </div>
                    </Radio.Group>
                  ) : (
                    <Input size="large" placeholder="Tell us more..." style={{ background: 'rgba(15,23,42,0.6)', color: '#fff' }} />
                  )}
                </Form.Item>
              ))}
              
              <Button type="primary" htmlType="submit" size="large" block style={{ marginTop: '24px', height: '54px', fontSize: '17px', borderRadius: '12px' }}>
                Finalize Booking &rarr;
              </Button>
            </Form>
          )}
        </Card>
      </motion.div>
    </div>
  );
};

export default DynamicQuestions;
