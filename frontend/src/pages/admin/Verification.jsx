import React, { useState } from 'react';
import { Typography, Table, Tag, Button, Space, message, Modal } from 'antd';
import { motion } from 'framer-motion';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const mockMechanicsPending = [
    {
        _id: '1',
        name: 'Mike Mechanic',
        phone: '+1 987 654 3210',
        shopName: 'Elite Motors',
        license: 'LIC-12345-ABCD',
        experience: '5 years',
        services: ['Battery', 'Engine'],
        isVerified: false
    },
    {
        _id: '2',
        name: 'Sara Auto',
        phone: '+1 555 444 3333',
        shopName: 'QuickFix Auto',
        license: 'LIC-99999-WXYZ',
        experience: '2 years',
        services: ['Tires', 'Tow'],
        isVerified: false
    }
];

const AdminVerification = () => {
    const [data, setData] = useState(mockMechanicsPending);

    const handleVerify = (id) => {
        Modal.confirm({
            title: 'Verify Mechanic?',
            content: 'This will allow the mechanic to receive jobs on the platform.',
            background: '#1e293b',
            onOk: () => {
                // Mock API call to update mechanic isVerified = true
                message.success('Mechanic Verified successfully');
                setData(data.filter(m => m._id !== id));
            }
        });
    };

    const handleReject = (id) => {
        Modal.confirm({
            title: 'Reject Mechanic?',
            content: 'This will deny their application.',
            okType: 'danger',
            onOk: () => {
                message.success('Mechanic application rejected');
                setData(data.filter(m => m._id !== id));
            }
        });
    };

    const columns = [
        {
            title: 'Partner Details',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <div>
                   <Text style={{ color: '#fff', display: 'block', fontWeight: 600 }}>{text}</Text>
                   <Text style={{ color: '#94a3b8', fontSize: '13px' }}>{record.phone}</Text>
                </div>
            )
        },
        {
            title: 'Shop Info',
            dataIndex: 'shopName',
            key: 'shop',
            render: (text, record) => (
                <div>
                   <Text style={{ color: '#fff', display: 'block' }}>{text}</Text>
                   <Text style={{ color: '#94a3b8', fontSize: '12px', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>{record.license}</Text>
                </div>
            )
        },
        {
            title: 'Services',
            key: 'services',
            dataIndex: 'services',
            render: (services) => (
                <Space size={[0, 4]} wrap>
                    {services.map(s => <Tag key={s} color="blue">{s}</Tag>)}
                </Space>
            )
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button 
                        type="primary" 
                        icon={<CheckCircleOutlined />} 
                        style={{ background: '#10b981', borderColor: '#10b981' }}
                        size="small"
                        onClick={() => handleVerify(record._id)}
                    >
                        Approve
                    </Button>
                    <Button 
                        danger 
                        icon={<CloseCircleOutlined />} 
                        size="small"
                        onClick={() => handleReject(record._id)}
                    >
                        Reject
                    </Button>
                </Space>
            )
        }
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Title level={3} style={{ color: '#fff', marginBottom: '24px' }}>Pending Shop Verifications</Title>
            
            <div className="glass-panel" style={{ overflowX: 'auto' }}>
                <Table 
                    columns={columns} 
                    dataSource={data} 
                    rowKey="_id"
                    pagination={false}
                    className="dark-table"
                />
            </div>
            <style>{`
                .dark-table .ant-table {
                    background: transparent !important;
                    color: #fff;
                }
                .dark-table .ant-table-thead > tr > th {
                    background: rgba(15, 23, 42, 0.8) !important;
                    color: #94a3b8 !important;
                    border-bottom: 1px solid rgba(255,255,255,0.08);
                }
                .dark-table .ant-table-tbody > tr > td {
                    border-bottom: 1px solid rgba(255,255,255,0.08);
                }
                .dark-table .ant-table-tbody > tr:hover > td {
                    background: rgba(59,130,246,0.1) !important;
                }
            `}</style>
        </motion.div>
    );
};

export default AdminVerification;
